// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title EoSRegistry
/// @notice Public, append-only log of EoS observations on Robinhood Chain testnet.
/// @dev An observation commits to a deterministic report produced off-chain by the EoS
///      observe service. Only the keccak256 hash of the canonical report is stored, so
///      anyone can recompute it from the same chain facts and verify the record.
///      The registry has no owner, no admin functions and holds no funds.
contract EoSRegistry {
    /// @notice Highest severity the EoS signal engine can emit (info=0, low, medium, high=3).
    uint8 public constant MAX_SEVERITY = 3;

    struct Observation {
        address observer;
        address target;
        bytes32 reportHash;
        uint64 observedAt;
        uint32 signalCount;
        uint8 maxSeverity;
    }

    Observation[] private _observations;
    mapping(address target => uint256[] ids) private _observationsByTarget;

    event ObservationRecorded(
        uint256 indexed id,
        address indexed observer,
        address indexed target,
        bytes32 reportHash,
        uint32 signalCount,
        uint8 maxSeverity
    );

    error ZeroTarget();
    error EmptyReport();
    error InvalidSeverity(uint8 severity);
    error UnknownObservation(uint256 id);

    /// @notice Record an observation of `target`.
    /// @param target Wallet or contract that was observed.
    /// @param reportHash keccak256 of the canonical EoS report JSON.
    /// @param signalCount Number of signals in the report.
    /// @param maxSeverity Highest signal severity in the report (0-3).
    /// @return id Sequential observation id.
    function recordObservation(
        address target,
        bytes32 reportHash,
        uint32 signalCount,
        uint8 maxSeverity
    ) external returns (uint256 id) {
        if (target == address(0)) revert ZeroTarget();
        if (reportHash == bytes32(0)) revert EmptyReport();
        if (maxSeverity > MAX_SEVERITY) revert InvalidSeverity(maxSeverity);

        id = _observations.length;
        _observations.push(
            Observation({
                observer: msg.sender,
                target: target,
                reportHash: reportHash,
                // forge-lint: disable-next-line(unsafe-typecast)
                observedAt: uint64(block.timestamp),
                signalCount: signalCount,
                maxSeverity: maxSeverity
            })
        );
        _observationsByTarget[target].push(id);

        emit ObservationRecorded(id, msg.sender, target, reportHash, signalCount, maxSeverity);
    }

    function observationCount() external view returns (uint256) {
        return _observations.length;
    }

    function getObservation(uint256 id) external view returns (Observation memory) {
        if (id >= _observations.length) revert UnknownObservation(id);
        return _observations[id];
    }

    function targetObservationCount(address target) external view returns (uint256) {
        return _observationsByTarget[target].length;
    }

    /// @notice Most recent observation of `target`. Reverts if the target was never observed.
    function latestObservationOf(address target)
        external
        view
        returns (uint256 id, Observation memory observation)
    {
        uint256[] storage ids = _observationsByTarget[target];
        if (ids.length == 0) revert UnknownObservation(type(uint256).max);
        id = ids[ids.length - 1];
        observation = _observations[id];
    }
}
