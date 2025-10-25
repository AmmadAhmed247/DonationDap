Contract :
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;


contract DonationApp{
    struct Donations{
        address donor;
        string name;
        string message;
        uint amount;
    }
    address public owner;

    constructor(){
        owner=msg.sender;
    }
    Donations[] public donations;

    function donation(string memory _name , string memory _message)public payable{
        require(msg.value>0,"Donation should be greater than zero");
        donations.push(Donations(msg.sender,_name,_message,msg.value));
    }
    function getDonations()public view returns(Donations[] memory){
        return donations;
    }
    function withdraw()public{
        require(msg.sender==owner,"You are not the owner!");
        payable(owner).transfer(address(this).balance);
    }
    receive() external payable { }

}

Its a mini donation dap , where user can connects their wallet and drop a donation with the message (message was also stored on Blockchain) deployed on sepoila 
