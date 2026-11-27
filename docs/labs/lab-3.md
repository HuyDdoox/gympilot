# LAB 3

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 3.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu rõ cách quản lý trạng thái trong React.

Biết cách hiển thị nội dung linh hoạt dựa trên trạng thái.

Thành thạo cách hiển thị danh sách dữ liệu và styling với React-Bootstrap.


## NỘI DUNG



### PHẦN I: State Component



#### Bài 1 Tổng quan về State và useState ( 2 điểm ):


Yêu cầu:

1. Hiển thị:

- "Số lần nhấn nút: [state]".

- Một nút bấm "Tăng giá trị".

2. Sử dụng useState để quản lý state của giá trị.

3. Styling bằng React-Bootstrap.

Hướng dẫn:

Tạo file src/labs/lab-3/Bai1.jsx:

import { useState } from "react";

import { Button, Container } from "react-bootstrap";

function Bai1() {

const [count, setCount] = useState(0);

return (

<Container className="text-center mt-5">

<h1>Số lần nhấn nút: {count}</h1>

<Button variant="primary" onClick={() => setCount(count + 1)}>

Tăng giá trị

</Button>

</Container>

);

}

export default Bai1;

2. Sử dụng Bai1.jsx trong App.jsx:

import Bai1 from "./Labs/Lab-3/Bai1";

function App() {

return (

<div>

<Bai1 />

</div>

);

}

export default App;


#### Bài 2 Quản lý nhiều state ( 2 điểm ):


Yêu cầu:

1. Quản lý hai state:

- counter: Lưu số lần nhấn nút.

- message: Hiển thị trạng thái "Tăng" hoặc "Giảm".

2. Styling với React-Bootstrap.

Hướng dẫn:

Tạo file src/labs/lab-3/Bai2.jsx:

import { useState } from "react";

import { Button, Container } from "react-bootstrap";

function Bai2() {

const [counter, setCounter] = useState(0);

const [message, setMessage] = useState("");

const handleIncrease = () => {

setCounter(counter + 1);

setMessage("Tăng");

};

const handleDecrease = () => {

setCounter(counter - 1);

setMessage("Giảm");

};

return (

<Container className="text-center mt-5">

<h1>Giá trị hiện tại: {counter}</h1>

<p>Trạng thái: {message}</p>

<Button variant="success" onClick={handleIncrease} className="me-2">

Tăng giá trị

</Button>

<Button variant="danger" onClick={handleDecrease}>

Giảm giá trị

</Button>

</Container>

);

}

export default Bai2;

2. Sử dụng Bai2.jsx trong App.jsx:

import Bai2 from "./Labs/Lab-3/Bai2";

function App() {

return (

<div>

<Bai2 />

</div>

);

}

export default App;


### PHẦN II: Conditional Rendering và Rendering List



#### Bài 3 Conditional Rendering với React-Bootstrap( 3 điểm ):


Yêu cầu:

1. Hiển thị dòng chữ "Hiển thị nội dung" khi state show là true.

2. Styling bằng React-Bootstrap.

Hướng dẫn:

Tạo file src/labs/lab-3/Bai3.jsx:

import { useState } from "react";

import { Button, Alert } from "react-bootstrap";

function Bai3() {

const [show, setShow] = useState(true);

return (

<div className="text-center mt-5">

{show && <Alert variant="info">Hiển thị nội dung</Alert>}

<Button onClick={() => setShow(!show)} variant="primary">

{show ? "Ẩn" : "Hiển thị"}

</Button>

</div>

);

}

export default Bai3;

Sử dụng Bai3 trong App.jsx:

import Bai3 from "./Labs/Lab-3/Bai3";

function App() {

return (

<div>

<Bai3 />

</div>

);

}

export default App;


#### Bài 4 Rendering List với State, Props, và chi tiết sản phẩm ( 3 điểm ):


Yêu cầu:

1. Sử dụng state để lưu danh sách sản phẩm trong component cha.

2. Truyền danh sách sản phẩm xuống component con dưới dạng props.

3. Hiển thị sản phẩm dạng bảng với các trường:

- ID, Tên sản phẩm, Ảnh sản phẩm, Số lượng, Tình trạng (Còn hàng/Hết hàng)

Giá (định dạng VND)

Hướng dẫn:

Tạo file src/labs/lab-3/ProductList.jsx (component cha):

import { useState } from "react";

import ProductItem from "./ProductItem";

import { Container, Table } from "react-bootstrap";

function ProductList() {

const [products] = useState([

{

id: 1,

name: "Sản phẩm 1",

image: "https://picsum.photos/id/1/300/300",

quantity: 10,

status: "Còn hàng",

price: 100000,

},

{

id: 2,

name: "Sản phẩm 2",

image: "https://picsum.photos/id/2/300/300",

quantity: 0,

status: "Hết hàng",

price: 200000,

},

{

id: 3,

name: "Sản phẩm 3",

image: "https://picsum.photos/id/3/300/300",

quantity: 5,

status: "Còn hàng",

price: 300000,

},

]);

return (

<Container className="mt-5">

<h1 className="text-center">Danh sách sản phẩm</h1>

<Table striped bordered hover>

<thead>

<tr>

<th>#</th>

<th>Tên sản phẩm</th>

<th>Ảnh</th>

<th>Số lượng</th>

<th>Tình trạng</th>

<th>Giá</th>

</tr>

</thead>

<tbody>

{products.map((product) => (

<ProductItem key={product.id} product={product} />

))}

</tbody>

</Table>

</Container>

);

}

export default ProductList;

Tạo file src/labs/lab-3/ProductItem.jsx (component con):

import { Badge } from "react-bootstrap";

function ProductItem({ product }) {

const formatPrice = (price) => {

return new Intl.NumberFormat("vi-VN", {

style: "currency",

currency: "VND",

}).format(price);

};

return (

<tr>

<td>{product.id}</td>

<td>{product.name}</td>

<td>

<img src={product.image} alt={product.name} style={{ width: "100px" }} />

</td>

<td>{product.quantity}</td>

<td>

<Badge bg={product.status === "Còn hàng" ? "success" : "danger"}>

{product.status}

</Badge>

</td>

<td>{formatPrice(product.price)}</td>

</tr>

);

}

export default ProductItem;

Sử dụng ProductList trong App.jsx:

import ProductList from "./Labs/Lab-3/ProductList";

function App() {

return (

<div>

<ProductList />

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