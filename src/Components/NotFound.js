import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container
      fluid
      className="d-flex vh-100 justify-content-center align-items-center bg-light text-center"
    >
      <Row>
        <Col>
          <h1 className="display-1 fw-bold text-danger">404</h1>
          <h2 className="mb-3">صفحه پیدا نشد</h2>
          <p className="text-muted mb-4">
            متأسفانه صفحه‌ای که دنبالش هستید وجود ندارد یا حذف شده است.
          </p>
          <Button as={Link} to="/" variant="primary" size="lg">
            بازگشت به صفحه اصلی
          </Button>
        </Col>
      </Row>
    </Container>
  );
}
