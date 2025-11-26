import CommentList from "./CommentList";

const CommentsContainer = () => {
  const commentsData = [
    {
      name: "Vishva Reddy",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
      replies: [
        {
          name: "Vishva Reddy",
          text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
          replies: [
            {
              name: "Vishva Reddy",
              text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
              replies: [
                {
                  name: "Vishva Reddy",
                  text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
                  replies: [
                    {
                      name: "Vishva Reddy",
                      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
                      replies: [],
                    },
                  ],
                },
                {
                  name: "Vishva Reddy",
                  text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
                  replies: [],
                },
              ],
            },
            {
              name: "Vishva Reddy",
              text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
              replies: [],
            },
          ],
        },
      ],
    },
    {
      name: "Vishva Reddy",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
      replies: [],
    },
    {
      name: "Vishva Reddy",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
      replies: [
        {
          name: "Vishva Reddy",
          text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
          replies: [],
        },
      ],
    },
  ];

  return (
    <div className="m-5 p-2 w-[1400px]">
      <h1 className="text-2xl font-bold">Comments:</h1>
      <CommentList comments={commentsData} />
    </div>
  );
};

export default CommentsContainer;
