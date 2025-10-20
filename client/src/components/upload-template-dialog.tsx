import { useState } from "react";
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

const uploadTemplateSchema = z.object({
  id: z.string().min(1, "템플릿 ID를 입력해주세요"),
  name: z.string().min(1, "이름을 입력해주세요"),
  version: z.string().min(1, "버전을 입력해주세요"),
  status: z.enum(["active", "beta", "draft"]),
  bundleUrl: z.string().min(1, "번들 URL을 입력해주세요"),
  contractVersion: z.string().default("1.0.0"),
});

type UploadTemplateForm = z.infer<typeof uploadTemplateSchema>;

interface UploadTemplateDialogProps {
  children: React.ReactNode;
  onSuccess?: () => void;
}

export function UploadTemplateDialog({
  children,
  onSuccess,
}: UploadTemplateDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<UploadTemplateForm>({
    resolver: zodResolver(uploadTemplateSchema),
    defaultValues: {
      id: "",
      name: "",
      version: "1.0.0",
      status: "draft",
      bundleUrl: "/templates/",
      contractVersion: "1.0.0",
    },
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: UploadTemplateForm) => {
      const response = await apiRequest("POST", "/api/templates", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
      toast({
        title: "성공",
        description: "템플릿이 업로드되었습니다.",
      });
      setOpen(false);
      form.reset();
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: "오류",
        description: error.message || "템플릿 업로드에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: UploadTemplateForm) => {
    uploadMutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>템플릿 업로드</DialogTitle>
          <DialogDescription>
            새로운 액티비티 템플릿을 시스템에 등록하세요.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>템플릿 ID</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="예: quiz-template-v2"
                      data-testid="input-template-id"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>템플릿 이름</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="예: Quiz Template"
                      data-testid="input-template-name"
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
                      data-testid="input-template-version"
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
                      <SelectTrigger data-testid="select-template-status">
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
                      data-testid="input-bundle-url"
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
                      data-testid="input-contract-version"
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
                data-testid="button-cancel-template"
              >
                취소
              </Button>
              <Button
                type="submit"
                disabled={uploadMutation.isPending}
                data-testid="button-submit-template"
              >
                {uploadMutation.isPending ? "업로드 중..." : "업로드"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
