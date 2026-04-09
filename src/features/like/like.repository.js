// Please don't change the pre-written code
// Import the necessary modules here
import mongoose from "mongoose";
import { jobModels } from "../jobs/job.repository.js";
import { UserModel } from "../user/user.repository.js";
import { likeSchema } from "./like.schema.js";
const LikeModels = mongoose.model("Likes", likeSchema);
export const likeRepo = async (user_id, job_id, model) => {
  console.log("Inside the likeRepo");
  try {
    // check the user is exist or not
    const user = await UserModel.findOne({ _id: user_id });
    console.log("User find : ", user);

    if (!user) {
      // user does not exist
      throw new Error("User not exists.");
    }

    // create the like
    let newLike = new LikeModels({
      user: user_id,
      likeable: job_id,
      on_model: model,
    });

    console.log("New Like Created : ", newLike);

    // now model either be a "Job" || "User"
    if (model === "Job") {
      // now find the job_id in the jobs
      const job = await jobModels.findOne({ _id: job_id });
      console.log("Job Found : ", job);
      if (!job) {
        // if job not found
        throw new Error("Job not found");
      }
    }
    await newLike.save();
    console.log("Returning the new like");
    return newLike;
  } catch (err) {
    throw err;
  }
};
export const getLikesRepo = async (id, on_model, userId) => {
  try {
    // check user is exist or not
    const user = await UserModel.findOne({ _id: userId });
    if (!user) {
      throw new Error("User not found.");
    }

    if (on_model === "Job") {
      const job = await jobModels.findOne({ _id: id });
      if (!job) {
        throw new Error("Job not found.");
      }
    }

    // now retive the liks
    const likes = await LikeModels.find({
      user: userId,
      likeable: id,
      on_model,
    });
    return likes;
  } catch (err) {
    throw err;
  }
};
