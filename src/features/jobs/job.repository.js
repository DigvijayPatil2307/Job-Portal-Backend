// Please don't change the pre-written code
// Import the necessary modules here

import mongoose from "mongoose";
import { jobSchema } from "./schema/newJob.schema.js";
import { applyJobSchema } from "./schema/applyJob.schema.js";

export const jobModels = mongoose.model("Job", jobSchema);
export const applyJobModels = mongoose.model("AppliedJob", applyJobSchema);

export const createNewJob = async (job, userType) => {
  // if only the "recruiter" then only allow to create job
  try {
    if (userType === "recruiter") {
      // create the job
      let newJob = new jobModels(job);
      console.log("New job created : ", newJob);
      await newJob.save();
      return newJob;
    } else {
      throw new Error("Invalid type of user.");
    }
  } catch (err) {
    throw err;
  }
};

export const applyJobRepo = async (jobId, userId) => {
  try {
    // create the applied job instance
    let appliedJob = new applyJobModels({ jobId, userId });
    console.log("Applied job : ", appliedJob);

    // now add the userId to the jobSchema applicants

    // check is user alredy applied to same job
    let user = await applyJobModels.findOne({ $and: [{ jobId }, { userId }] });
    if (user) {
      // already applied to job
      return;
    }

    await jobModels.updateOne(
      { _id: jobId },
      {
        $push: { applicants: userId },
      },
    );
    await appliedJob.save();
    const updatedJob = await jobModels.findById(jobId);
    return updatedJob;
  } catch (err) {
    throw err;
  }
};
export const findJobRepo = async (_id) => {
  return await jobModels.findOne({ _id });
};
