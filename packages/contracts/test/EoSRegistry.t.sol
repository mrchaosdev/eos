// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {EoSRegistry} from "../src/EoSRegistry.sol";

contract EoSRegistryTest is Test {
    EoSRegistry internal registry;

    address internal observer = makeAddr("observer");
    address internal target = makeAddr("target");
    bytes32 internal reportHash = keccak256("eos-report");

    event ObservationRecorded(
        uint256 indexed id,
        address indexed observer,
        address indexed target,
        bytes32 reportHash,
        uint32 signalCount,
        uint8 maxSeverity
    );

    function setUp() public {
        registry = new EoSRegistry();
    }

    function test_recordObservation_storesAndEmits() public {
        vm.warp(1_800_000_000);
        vm.expectEmit(true, true, true, true);
        emit ObservationRecorded(0, observer, target, reportHash, 4, 2);

        vm.prank(observer);
        uint256 id = registry.recordObservation(target, reportHash, 4, 2);

        assertEq(id, 0);
        assertEq(registry.observationCount(), 1);
        assertEq(registry.targetObservationCount(target), 1);

        EoSRegistry.Observation memory o = registry.getObservation(0);
        assertEq(o.observer, observer);
        assertEq(o.target, target);
        assertEq(o.reportHash, reportHash);
        assertEq(o.observedAt, 1_800_000_000);
        assertEq(o.signalCount, 4);
        assertEq(o.maxSeverity, 2);
    }

    function test_latestObservationOf_returnsMostRecent() public {
        registry.recordObservation(target, reportHash, 1, 0);
        registry.recordObservation(makeAddr("other"), reportHash, 1, 0);
        registry.recordObservation(target, keccak256("second"), 2, 1);

        (uint256 id, EoSRegistry.Observation memory o) = registry.latestObservationOf(target);
        assertEq(id, 2);
        assertEq(o.reportHash, keccak256("second"));
        assertEq(registry.targetObservationCount(target), 2);
    }

    function test_revert_zeroTarget() public {
        vm.expectRevert(EoSRegistry.ZeroTarget.selector);
        registry.recordObservation(address(0), reportHash, 0, 0);
    }

    function test_revert_emptyReport() public {
        vm.expectRevert(EoSRegistry.EmptyReport.selector);
        registry.recordObservation(target, bytes32(0), 0, 0);
    }

    function test_revert_invalidSeverity() public {
        vm.expectRevert(abi.encodeWithSelector(EoSRegistry.InvalidSeverity.selector, uint8(4)));
        registry.recordObservation(target, reportHash, 0, 4);
    }

    function test_revert_unknownObservation() public {
        vm.expectRevert(abi.encodeWithSelector(EoSRegistry.UnknownObservation.selector, uint256(0)));
        registry.getObservation(0);

        vm.expectRevert(
            abi.encodeWithSelector(EoSRegistry.UnknownObservation.selector, type(uint256).max)
        );
        registry.latestObservationOf(target);
    }

    function testFuzz_recordObservation(address t, bytes32 h, uint32 count, uint8 severity) public {
        vm.assume(t != address(0) && h != bytes32(0));
        severity = uint8(bound(severity, 0, registry.MAX_SEVERITY()));

        uint256 id = registry.recordObservation(t, h, count, severity);
        EoSRegistry.Observation memory o = registry.getObservation(id);
        assertEq(o.target, t);
        assertEq(o.reportHash, h);
        assertEq(o.signalCount, count);
        assertEq(o.maxSeverity, severity);
    }
}
