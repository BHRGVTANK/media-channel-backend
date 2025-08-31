import mongoose, {Schema, Document, Types} from "mongoose";

interface ISubscription extends Document {
    subscriber: Types.ObjectId;
    channel: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const subscriptionSchema = new Schema({
    subscriber: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    channel: {
        type: Schema.Types.ObjectId,
        ref: "User", 
        required: true
    }
}, {timestamps: true})

export const Subscription = mongoose.model<ISubscription>("Subscription", subscriptionSchema);