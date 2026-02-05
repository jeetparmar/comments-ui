import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type Comment = {
  id: string;
  parentId: string | null;
  postedAt: string;
  text: string;
  totalSubComments: number;
};

export type CommentsResponse = {
  comments: Comment[];
  totalComments?: number;
  message?: string;
};

export type ResponseData = {
  status?: "SUCCESS" | "FAILURE";
  message?: string;
};

export type CommentResponse = ResponseData & {
  comment?: Comment;
};

export const commentsApi = createApi({
  reducerPath: "commentsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "",
  }),
  tagTypes: ["Comments", "Comment"],
  endpoints: (builder) => ({
    getComments: builder.query<
      CommentsResponse,
      { page: number; pageSize: number; parentId?: string | null; text?: string }
    >({
      query: ({ page, pageSize, parentId, text }) => {
        const params = new URLSearchParams({
          page: String(page),
          pageSize: String(pageSize),
        });
        if (parentId) params.set("parentId", parentId);
        if (text) params.set("text", text);
        return `/api/v1/comments?${params.toString()}`;
      },
      providesTags: (result) =>
        result?.comments?.length
          ? [
            ...result.comments.map((c) => ({ type: "Comment" as const, id: c.id })),
            { type: "Comments" as const, id: "LIST" },
          ]
          : [{ type: "Comments" as const, id: "LIST" }],
    }),
    getCommentById: builder.query<CommentResponse, { id: string }>({
      query: ({ id }) => `/api/v1/comments/${id}`,
      providesTags: (_result, _err, arg) => [{ type: "Comment", id: arg.id }],
    }),
    createComment: builder.mutation<
      ResponseData,
      { text: string; parentId?: string | null }
    >({
      query: ({ text, parentId }) => ({
        url: parentId
          ? `/api/v1/comments?parentId=${encodeURIComponent(parentId)}`
          : "/api/v1/comments",
        method: "POST",
        body: { text },
      }),
      invalidatesTags: [{ type: "Comments", id: "LIST" }],
    }),
    updateComment: builder.mutation<
      ResponseData,
      { id: string; text: string }
    >({
      query: ({ id, text }) => ({
        url: `/api/v1/comments/${id}`,
        method: "PUT",
        body: { text },
      }),
      invalidatesTags: (_res, _err, arg) => [
        { type: "Comment", id: arg.id },
        { type: "Comments", id: "LIST" },
      ],
    }),
    deleteComment: builder.mutation<ResponseData, { id: string }>({
      query: ({ id }) => ({
        url: `/api/v1/comments/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_res, _err, arg) => [
        { type: "Comment", id: arg.id },
        { type: "Comments", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useGetCommentByIdQuery,
  useCreateCommentMutation,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentsApi;
