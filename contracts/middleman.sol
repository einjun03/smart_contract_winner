// SPDX-License-Identifier: MIT
pragma solidity ^0.8.4;

contract Middleman {
    function emit_winner (address root_addr) external {
        bytes memory payload = abi.encodeWithSignature("attempt()");
        (bool s, ) = root_addr.call(payload);
        assert(s);
    }
}