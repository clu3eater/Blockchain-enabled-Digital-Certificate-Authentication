// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CertificateNFT is ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;

    struct Certificate {
        uint256 issueDate;
        uint256 expiryDate;
        bool isRevoked;
    }

    mapping(uint256 => Certificate) public certificates;

    event CertificateIssued(
        uint256 indexed tokenId,
        address indexed recipient,
        string metadataURI
    );
    event CertificateRevoked(uint256 indexed tokenId);

    constructor() ERC721("CertificateNFT", "CERT") Ownable(msg.sender) {}

    function issueCertificate(
        address studentWallet,
        string memory name,
        string memory roll,
        string memory course,
        uint256 expiryTimestamp,
        string memory metadataURI
    ) external onlyOwner returns (uint256) {
        _tokenIdCounter++;
        uint256 tokenId = _tokenIdCounter;

        _safeMint(studentWallet, tokenId);
        _setTokenURI(tokenId, metadataURI);

        certificates[tokenId] = Certificate({
            issueDate: block.timestamp,
            expiryDate: expiryTimestamp,
            isRevoked: false
        });

        emit CertificateIssued(tokenId, studentWallet, metadataURI);

        return tokenId;
    }

    function revokeCertificate(uint256 tokenId) external onlyOwner {
        require(
            !certificates[tokenId].isRevoked,
            "Certificate is already revoked"
        );

        certificates[tokenId].isRevoked = true;

        emit CertificateRevoked(tokenId);
    }

    function verifyCertificate(
        uint256 tokenId
    ) external view returns (string memory) {
        if (_ownerOf(tokenId) == address(0)) {
            return "INVALID";
        }

        if (certificates[tokenId].isRevoked) {
            return "REVOKED";
        }

        if (block.timestamp > certificates[tokenId].expiryDate) {
            return "EXPIRED";
        }

        return "VALID";
    }
}
