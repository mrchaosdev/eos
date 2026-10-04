// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console2} from "forge-std/Script.sol";
import {EoSRegistry} from "../src/EoSRegistry.sol";

/// @notice Deploys EoSRegistry. The signer comes from the CLI (--account / --ledger),
///         never from a private key stored in this repository.
contract Deploy is Script {
    function run() external returns (EoSRegistry registry) {
        vm.startBroadcast();
        registry = new EoSRegistry();
        vm.stopBroadcast();

        console2.log("EoSRegistry deployed at", address(registry));
        console2.log("chainId", block.chainid);
        console2.log("block", block.number);
    }
}
