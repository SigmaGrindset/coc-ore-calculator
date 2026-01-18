
import { redHatDisplay } from "@/app/ui/fonts";

const notFound = async (props: any) => {

  return (
    <div className="flex flex-col items-center gap-2">
      <h1 className="text-red-400 text-xl font-medium text-center">Not Found</h1>
      <p className="text-red-100 text-base max-w-xl text-center">We couldn't find a user matching this tag. Please check again to make sure you have the correct user tag.</p>
    </div >
  );
}

export default notFound;
