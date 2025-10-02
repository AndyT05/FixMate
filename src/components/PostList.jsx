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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 ">
      {posts.map((post) => (
        <Link to={`/post/${post.id}`} key={post.id}>
          <Card className="flex flex-col md:aspect-[4/5] transition-all duration-200 hover:scale-104">
            <CardHeader>
              <CardTitle className="flex items-center gap-4">
                {post.avatar_url ? (
                  <img
                    src={post.avatar_url}
                    alt="User Avatar"
                    className="w-[35px] h-[35px] rounded-full object-cover"
                  ></img>
                ) : (
                  <div className="w-[35px] h-[35px] rounded-full bg-gradient-to-tl from-blue-500 to-purple-500"></div>
                )}
                {post.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <img
                src={post.image_url}
                alt={post.title}
                className="w-full h-46 object-cover rounded"
              />
            </CardContent>
            <CardContent className="text-gray-500 text-sm dark:text-gray-400 flex-1 overflow-hidden">
              <p className="break-words">{post.content}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default PostList;
