
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from "reactstrap";
import { MessageSquare, BookOpen } from "react-feather";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
import "@styles/react/apps/app-users.scss";

import { getNewsComments } from "../store";
import Table from "./Table.js";

const CommentsList = () => {
  const dispatch = useDispatch();

  const { courseTotalCount, newsComments } = useSelector(
    (state) => state.comments
  );

  useEffect(() => {
    dispatch(getNewsComments());
  }, [dispatch]);

  return (
    <div className="app-user-list">
      <Row>
        <Col lg="6" sm="6">
          <StatsHorizontal
            color="primary"
            statTitle="دیدگاه‌های دوره‌ها"
            icon={<BookOpen size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">
                {courseTotalCount.toLocaleString()}
              </h3>
            }
          />
        </Col>

        <Col lg="6" sm="6">
          <StatsHorizontal
            color="success"
            statTitle="دیدگاه‌های اخبار"
            icon={<MessageSquare size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">
                {newsComments.length.toLocaleString()}
              </h3>
            }
          />
        </Col>
      </Row>

      <Table />
    </div>
  );
};

export default CommentsList;
