# LAB 4

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 4.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu cách quản lý sự kiện trong ReactJS.

Sử dụng state để cập nhật giao diện dựa trên sự kiện.

Biết cách truyền tham số vào các hàm xử lý sự kiện.

Hiểu khái niệm Controlled Components và Uncontrolled Components.

Tạo và quản lý form sử dụng React Hook Form.


## NỘI DUNG



### PHẦN I: Event Handling



#### Bài 1 OnClick và Hàm truyền tham số ( 2 điểm ):


Yêu cầu:

1. Tạo giao diện với React-Bootstrap gồm 3 nút bấm.

2. Khi nhấn vào từng nút, hiển thị thông báo “Bạn đã nhấn vào nút số [nút số]”.

Hướng dẫn:

1. Tạo file src/labs/lab-4/Bai1.jsx:

import { useState } from "react";

import { Button, Container } from "react-bootstrap";

function Bai1() {

const [message, setMessage] = useState("");

const handleClick = (buttonNumber) => {

setMessage(`Bạn đã nhấn vào nút số ${buttonNumber}`);

};

return (

<Container className="text-center mt-5">

<Button variant="primary" onClick={() => handleClick(1)} className="me-2">Nút 1</Button>

<Button variant="secondary" onClick={() => handleClick(2)} className="me-2">Nút 2</Button>

<Button variant="success" onClick={() => handleClick(3)}>Nút 3</Button>

<p className="mt-3">{message}</p>

</Container>

);

}

export default Bai1;


#### Bài 2 Sử dụng State để quản lý Event ( 2 điểm ):


Yêu cầu:

1. Tạo giao diện React-Bootstrap với một nút “Bật/Tắt”.

2. Khi nhấn nút, đổi trạng thái và hiển thị trạng thái hiện tại (“Bật” hoặc “Tắt”).

Hướng dẫn:

1. Tạo file src/labs/lab-4/Bai2.jsx:

import { useState } from "react";

import { Button, Container, Badge } from "react-bootstrap";

function Bai2() {

const [isOn, setIsOn] = useState(false);

return (

<Container className="text-center mt-5">

<Button variant={isOn ? "danger" : "primary"} onClick={() => setIsOn(!isOn)}>

{isOn ? "Tắt" : "Bật"}

</Button>

<p className="mt-3">

Trạng thái:{" "}

<Badge bg={isOn ? "success" : "secondary"}>{isOn ? "Bật" : "Tắt"}</Badge>

</p>

</Container>

);

}

export default Bai2;


### PHẦN II: Form và React Hook Form



#### Bài 3 Controlled Components và Form cơ bản ( 3 điểm ):


Yêu cầu:

1. Tạo giao diện form nhập liệu gồm:

- Tên: Input text.

- Tuổi: Input number.

- Nút “Gửi” để hiển thị thông tin đã nhập.

2. Sử dụng React-Bootstrap để tạo giao diện.

Hướng dẫn:

Tạo file src/labs/lab-4/Bai3.jsx:

import { useState } from "react";

import { Form, Button, Container } from "react-bootstrap";

function Bai3() {

const [formData, setFormData] = useState({ name: "", age: "" });

const handleChange = (e) => {

const { name, value } = e.target;

setFormData({ ...formData, [name]: value });

};

const handleSubmit = (e) => {

e.preventDefault();

alert(`Tên: ${formData.name}, Tuổi: ${formData.age}`);

};

return (

<Container className="mt-5">

<Form onSubmit={handleSubmit}>

<Form.Group className="mb-3">

<Form.Label>Tên</Form.Label>

<Form.Control

type="text"

name="name"

placeholder="Nhập tên của bạn"

value={formData.name}

onChange={handleChange}

/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Tuổi</Form.Label>

<Form.Control

type="number"

name="age"

placeholder="Nhập tuổi của bạn"

value={formData.age}

onChange={handleChange}

/>

</Form.Group>

<Button variant="primary" type="submit">

Gửi

</Button>

</Form>

</Container>

);

}

export default Bai3;


#### Bài 4 Thêm sản phẩm với React Hook Form và Validation ( 3 điểm ):


1. Tạo giao diện form để thêm sản phẩm với các trường:

- Tên sản phẩm: Input text.

- Ảnh sản phẩm: Input URL.

- Số lượng: Input number.

- Tình trạng: Dropdown (Còn hàng / Hết hàng).

- Giá (VND): Input number.

2. Xác thực các trường:

- Tên sản phẩm không được để trống.

- Ảnh sản phẩm phải là URL hợp lệ.

- Số lượng phải là số dương.

- Giá phải là số và có đơn vị VND.

Hiển thị thông tin sản phẩm sau khi submit.

Hướng dẫn:

Tạo file src/labs/lab-4/Bai4.jsx:

import { useState } from "react";

import { useForm } from "react-hook-form";

import { Form, Button, Container, Row, Col } from "react-bootstrap";

function Bai4() {

const {

register,

handleSubmit,

formState: { errors },

} = useForm();

const [product, setProduct] = useState(null);

const onSubmit = (data) => {

setProduct(data);

};

return (

<Container className="mt-5">

<h2>Thêm Sản phẩm</h2>

<Form onSubmit={handleSubmit(onSubmit)}>

<Form.Group className="mb-3">

<Form.Label>Tên sản phẩm</Form.Label>

<Form.Control

type="text"

placeholder="Nhập tên sản phẩm"

{...register("name", { required: "Tên sản phẩm không được để trống" })}

/>

{errors.name && <p className="text-danger">{errors.name.message}</p>}

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Ảnh</Form.Label>

<Form.Control

type="url"

placeholder="Nhập URL ảnh sản phẩm"

{...register("image", {

required: "Ảnh không được để trống",

pattern: {

value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|bmp))$/i,

message: "Định dạng ảnh không hợp lệ",

},

})}

/>

{errors.image && <p className="text-danger">{errors.image.message}</p>}

</Form.Group>

<Row>

<Col md={6}>

<Form.Group className="mb-3">

<Form.Label>Số lượng</Form.Label>

<Form.Control

type="number"

placeholder="Nhập số lượng"

{...register("quantity", {

required: "Số lượng không được để trống",

valueAsNumber: true,

min: { value: 1, message: "Số lượng phải lớn hơn 0" },

})}

/>

{errors.quantity && (

<p className="text-danger">{errors.quantity.message}</p>

)}

</Form.Group>

</Col>

<Col md={6}>

<Form.Group className="mb-3">

<Form.Label>Giá (VND)</Form.Label>

<Form.Control

type="number"

placeholder="Nhập giá sản phẩm"

{...register("price", {

required: "Giá không được để trống",

valueAsNumber: true,

min: { value: 1, message: "Giá phải lớn hơn 0" },

})}

/>

{errors.price && <p className="text-danger">{errors.price.message}</p>}

</Form.Group>

</Col>

</Row>

<Form.Group className="mb-3">

<Form.Label>Tình trạng</Form.Label>

<Form.Control as="select" {...register("status")}>

<option value="In Stock">Còn hàng</option>

<option value="Out of Stock">Hết hàng</option>

</Form.Control>

</Form.Group>

<Button variant="primary" type="submit">

Thêm sản phẩm

</Button>

</Form>

{product && (

<div className="mt-5">

<h3>Thông tin sản phẩm đã thêm:</h3>

<ul>

<li><strong>Tên sản phẩm:</strong> {product.name}</li>

<li><strong>Ảnh:</strong><img src={product.image} alt={product.name} width="100" /></li>

<li><strong>Số lượng:</strong> {product.quantity}</li>

<li><strong>Tình trạng:</strong> {product.status}</li>

<li><strong>Giá:</strong> {product.price} VND</li>

</ul>

</div>

)}

</Container>

);

}

export default Bai4;

Nhúng Bai4.jsx vào App.jsx

import Bai4 from "./Labs/Lab-4/Bai4";

function App() {

return (

<div>

<Bai4 />

</div>

);

}

export default App;


#### Bài 5: Giảng viên cho thêm


** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---