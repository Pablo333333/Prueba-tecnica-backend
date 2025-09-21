import { validate } from "class-validator";
import { plainToInstance } from "class-transformer";
import { UpdateAclDto } from "./update-acl.dto";
import { UpdateRetentionDto } from "./update-retention.dto";

describe("DTOs Validation", () => {
  describe("UpdateAclDto", () => {
    it("should validate valid ACL object", async () => {
      const validAclData = {
        acl: {
          owners: ["user1", "user2"],
          readers: ["user3", "user4"],
          updaters: ["user5"],
          roles: ["admin", "editor"],
        },
      };

      const dto = plainToInstance(UpdateAclDto, validAclData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
      expect(dto.acl).toEqual(validAclData.acl);
      expect(dto.acl.owners).toContain("user1");
      expect(dto.acl.readers).toContain("user3");
      expect(dto.acl.updaters).toContain("user5");
      expect(dto.acl.roles).toContain("admin");
    });

    it("should fail validation when acl is not an object", async () => {
      const invalidAclData = {
        acl: "not-an-object",
      };

      const dto = plainToInstance(UpdateAclDto, invalidAclData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe("acl");
      expect(errors[0].constraints).toHaveProperty("isObject");
    });

    it("should fail validation when acl is missing", async () => {
      const missingAclData = {};

      const dto = plainToInstance(UpdateAclDto, missingAclData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe("acl");
    });

    it("should validate ACL with empty arrays", async () => {
      const emptyArraysData = {
        acl: {
          owners: [],
          readers: [],
          updaters: [],
          roles: [],
        },
      };

      const dto = plainToInstance(UpdateAclDto, emptyArraysData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
      expect(dto.acl.owners).toEqual([]);
      expect(dto.acl.readers).toEqual([]);
      expect(dto.acl.updaters).toEqual([]);
      expect(dto.acl.roles).toEqual([]);
    });
  });

  describe("UpdateRetentionDto", () => {
    it("should validate valid retention object", async () => {
      const validRetentionData = {
        retention: {
          policyId: "policy-123",
          deleteAt: new Date("2025-12-31T23:59:59.000Z"),
          mode: "soft",
        },
      };

      const dto = plainToInstance(UpdateRetentionDto, validRetentionData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
      expect(dto.retention).toEqual(validRetentionData.retention);
      expect(dto.retention.policyId).toBe("policy-123");
      expect(dto.retention.mode).toBe("soft");
    });

    it("should validate retention with null deleteAt", async () => {
      const nullDeleteAtData = {
        retention: {
          policyId: "policy-456",
          deleteAt: null,
          mode: "hard",
        },
      };

      const dto = plainToInstance(UpdateRetentionDto, nullDeleteAtData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(0);
      expect(dto.retention.deleteAt).toBeNull();
      expect(dto.retention.mode).toBe("hard");
    });

    it("should fail validation when retention is not an object", async () => {
      const invalidRetentionData = {
        retention: "not-an-object",
      };

      const dto = plainToInstance(UpdateRetentionDto, invalidRetentionData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe("retention");
      expect(errors[0].constraints).toHaveProperty("isObject");
    });

    it("should fail validation when retention is missing", async () => {
      const missingRetentionData = {};

      const dto = plainToInstance(UpdateRetentionDto, missingRetentionData);
      const errors = await validate(dto);

      expect(errors).toHaveLength(1);
      expect(errors[0].property).toBe("retention");
    });
  });
});
