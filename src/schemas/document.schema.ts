import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Schema as MongooseSchema } from "mongoose";

@Schema({ timestamps: true })
export class DocumentEntity extends Document {
  @Prop({ required: true, index: true })
  customerId: string;

  @Prop()
  processId?: string;

  @Prop({
    type: {
      domain: String,
      category: String,
      docType: String,
    },
    required: true,
    index: true,
  })
  taxonomy: {
    domain: string;
    category: string;
    docType: string;
  };

  @Prop({ required: true })
  currentVersion: number;

  @Prop({
    type: {
      owners: [String],
      readers: [String],
      updaters: [String],
      roles: [String],
    },
    required: true,
  })
  acl: {
    owners: string[];
    readers: string[];
    updaters: string[];
    roles: string[];
  };

  @Prop({
    type: {
      policyId: { type: String, required: false },
      deleteAt: { type: Date, required: false, index: true },
      mode: { type: String, required: false },
    },
    required: true,
  })
  retention: {
    policyId?: string;
    deleteAt?: Date;
    mode?: string;
  };

  @Prop({ default: null, index: true })
  deletedAt?: Date;
}

export const DocumentSchema = SchemaFactory.createForClass(DocumentEntity);
DocumentSchema.index({ customerId: 1 });
DocumentSchema.index({
  "taxonomy.domain": 1,
  "taxonomy.category": 1,
  "taxonomy.docType": 1,
});
DocumentSchema.index({ deletedAt: 1 });
DocumentSchema.index({ "retention.deleteAt": 1 });
