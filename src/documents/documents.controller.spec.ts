import { Test, TestingModule } from "@nestjs/testing";
import { ForbiddenException } from "@nestjs/common";
import { DocumentsController, MockAuthGuard } from "./documents.controller";

describe("DocumentsController", () => {
  let controller: DocumentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DocumentsController],
      providers: [MockAuthGuard],
    }).compile();

    controller = module.get<DocumentsController>(DocumentsController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("getDocument", () => {
    const mockId = "test-document-id";
    const mockRequest = {
      headers: {
        "x-request-id": "test-request-123",
      },
    };

    it("should return document when user1 has access (ACL validation)", () => {
      const authorizedUser = "user1";

      const result = controller.getDocument(
        mockId,
        authorizedUser,
        mockRequest
      );

      expect(result).toBeDefined();
      expect(result._id).toBe(mockId);
      expect(result.customerId).toBe("customer123");
      expect(result.processId).toBe("process456");
      expect(result.taxonomy).toEqual({
        domain: "finance",
        category: "invoice",
        docType: "pdf",
      });
      expect(result.currentVersion).toBe(2);
      expect(result.acl).toEqual({
        owners: ["user1"],
        readers: ["user2"],
        updaters: ["user3"],
        roles: ["admin"],
      });
      expect(result.retention).toEqual({
        policyId: "ret123",
        deleteAt: null,
        mode: "soft",
      });
      expect(result.createdAt).toBeDefined();
      expect(result.updatedAt).toBeDefined();
      expect(result.deletedAt).toBeNull();
    });

    it("should return document when no user is provided (anonymous access)", () => {
      const noUser = undefined;

      const result = controller.getDocument(mockId, noUser, mockRequest);

      expect(result).toBeDefined();
      expect(result._id).toBe(mockId);
      expect(result.customerId).toBe("customer123");
    });

    it("should throw ForbiddenException when unauthorized user tries to access (ACL validation)", () => {
      const unauthorizedUser = "user2";

      expect(() => {
        controller.getDocument(mockId, unauthorizedUser, mockRequest);
      }).toThrow(ForbiddenException);

      expect(() => {
        controller.getDocument(mockId, unauthorizedUser, mockRequest);
      }).toThrow("No tienes permisos para ver este documento");
    });

    it("should throw ForbiddenException for any user different from user1", () => {
      const testCases = ["user3", "admin", "guest", "random-user"];

      testCases.forEach((user) => {
        expect(() => {
          controller.getDocument(mockId, user, mockRequest);
        }).toThrow(ForbiddenException);
      });
    });

    it("should generate random request ID when not provided in headers", () => {
      const requestWithoutId = { headers: {} };
      const authorizedUser = "user1";

      const result = controller.getDocument(
        mockId,
        authorizedUser,
        requestWithoutId
      );

      expect(result).toBeDefined();
      expect(result._id).toBe(mockId);
    });
  });

  describe("MockAuthGuard", () => {
    it("should always return true for canActivate", () => {
      const guard = new MockAuthGuard();
      const mockContext = {} as any;

      const result = guard.canActivate(mockContext);

      expect(result).toBe(true);
    });
  });
});
