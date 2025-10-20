import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Template } from "@shared/schema";

const editTemplateSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  version: z.string().min(1, "버전을 입력해주세요"),
  status: z.enum(["active", "beta", "draft"]),
  bundleUrl: z.string().min(1, "번들 URL을 입력해주세요"),
  contractVersion: z.string().default("1.0.0"),
});

type EditTemplateForm = z.infer<typeof editTemplateSchema>;

interface EditTemplateDialogProps {
  template: Template;
  children: React.ReactNode;
  onSuccess?: () => void;
}

export function EditTemplateDialog({
  template,
  children,
  onSuccess,
}: EditTemplateDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<EditTemplateForm>({
    resolver: zodResolver(editTemplateSchema),
    defaultValues: {
      name: template.name,
      version: template.version,
      status: template.status as "active" | "beta" | "draft",
      bundleUrl: template.bundleUrl,
      contractVersion: template.contractVersion,
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({
        name: template.name,
        version: template.version,
        status: template.status as "active" | "beta" | "draft",
        bundleUrl: template.bundleUrl,
        contractVersion: template.contractVersion,
      });
    }
  }, [open, template, form]);

  const updateMutation = useMutation({
    mutationFn: async (data: EditTemplateForm) => {
      const response = await apiRequest("PATCH", `/api/templates/${template.id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
      toast({
        title: "성공",
        description: "템플릿이 수정되었습니다.",
      });
      setOpen(false);
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "오류",
        description: error.message || "템플릿 수정에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: EditTemplateForm) => {
    updateMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>템플릿 편집</DialogTitle>
          <DialogDescription>
            {template.name} (ID: {template.id})
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>템플릿 이름</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="예: Quiz Template"
                      data-testid="input-edit-template-name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="version"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>버전</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="1.0.0"
                      data-testid="input-edit-template-version"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>상태</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-edit-template-status">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="beta">Beta</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bundleUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>번들 URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="/templates/my-template.html"
                      data-testid="input-edit-bundle-url"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contractVersion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contract 버전</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="1.0.0"
                      data-testid="input-edit-contract-version"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                data-testid="button-cancel-edit"
              >
                취소
              </Button>
              <Button
                type="submit"
                disabled={updateMutation.isPending}
                data-testid="button-submit-edit-template"
              >
                {updateMutation.isPending ? "저장 중..." : "저장"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
