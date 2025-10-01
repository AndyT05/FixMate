import { Link } from "react-router-dom";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PostList = ({ posts }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {posts.map((post) => (
        <Link
          to={`/post/${post.id}`}
          key={post.id}
          //className="max-w-sm bg-gray-800 border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700"
        >
          <Card>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-gray-500 text-sm dark:text-gray-400">
              <p className="break-words max-h-[100px] overflow-hidden">
                {post.content}
              </p>
            </CardContent>
            <CardFooter>
              <img
                src={post.image_url}
                alt={post.title}
                className="mt-4 w-full h-36 object-cover rounded"
              />
            </CardFooter>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default PostList;
