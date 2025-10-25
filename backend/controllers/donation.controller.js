import express from "express"
import donationContract from "../utils/donationcontract.js"
import {ethers} from "ethers"

export const getDonations=async(req , res)=>{
    try {
        const donations=await donationContract.getDonations();
        const formatted = donations.map((d) => ({
      donor: d.donor,
      name: d.name,
      message: d.message,
      amount: ethers.formatEther(d.amount), 
    }));
    res.json(formatted)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const donate=async(req , res)=>{
    const{name , message , amount}=req.body;
    try {
        const tx=await donationContract.donation(name, message , {
            value:ethers.parseEther(amount.toString())
        })
      
        const receipt = await tx.wait();
        res.json({
      success: true,
      txHash: receipt.hash,
      blockNumber: receipt.blockNumber,
      gasUsed: receipt.gasUsed.toString(),
    });
    } catch (error) {
        res.status(500).json({error:error.message})
    }
}