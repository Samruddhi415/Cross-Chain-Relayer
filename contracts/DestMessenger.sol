// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DestMessenger {
    mapping(uint256 => bool) public processedNonces;
    mapping(uint256 => bytes) public messages;
    event MessageHandled(
        uint256 nonce,
        uint32 sourceChainId,
        address sourceAddress,
        bytes message
    );

    function handleMessage(
        uint256 nonce,
        uint32 sourceChainId,
        address sourceAddress,
        bytes calldata message
    ) external {
        require(!processedNonces[nonce], "Message already processed");

        processedNonces[nonce] = true;
        messages[nonce] = message;
        emit MessageHandled(nonce, sourceChainId, sourceAddress, message);
    }
}
