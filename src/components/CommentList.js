import Comment from "./Comment"

const CommentList = ({comments}) => {
  return comments.map((comment, index) => {
    return (
      <div key={index}>
        <Comment  data={comment} />
        {comment.replies.length > 0 && (
          <div className="pl-5 border-l-2 border-gray-300 ml-5">
            <CommentList key={index} comments={comment.replies} />
          </div>
        )}
      </div>
    );
  });
   
};

export default CommentList;