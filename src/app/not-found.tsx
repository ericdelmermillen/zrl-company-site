import WallPaper from '@/components/WallPaper/WallPaper';
import "./NotFoundPage.scss";

const NotFoundPage = () => {
  return (
    <div className="notFoundPage">
      <h1 className="notFoundPage__heading">
        404
        <br className="notFoundPage__break"/>
        Page Not Found
      </h1>
      <WallPaper variant="not-found" />
    </div>
  );
};

export default NotFoundPage;