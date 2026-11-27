# LAB 2

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 2.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu và sử dụng JSX cơ bản, bao gồm biểu thức, nhiều dòng và wrapper

Biết cách tạo component và sử dụng nested component

Tìm hiểu và áp dụng Props, Props Children

Sử dụng React bootstrap để tạo giao diện đơn giản


## NỘI DUNG



### PHẦN I: Tổng quan JSX



#### Bài 1 ( 2 điểm ): biểu thức trong JSX


Yêu cầu:

Hiển thị nội dung : “chào mừng đến với Lab 2”

Sử dụng biểu thức JSX:

Tính và hiển thị tổng của hai số : 5 + 3

Hiển thị một chuỗi ghép từ các biến firstName = “React” và lastName = “JSX”

Thực hiện:

Tạo file src/labs/labs-2/Bai1.jsx với nội dung sau:

function Bai1() {

const firstName = "React";

const lastName = "JS";

return (

<div>

<h1>Chào mừng đến với Lab 2</h1>

<p>Tổng của 5 + 3 là: {5 + 3}</p>

<p>Họ và tên: {firstName + " " + lastName}</p>

</div>

);

}

export default Bai1;

Nhúng Bai1.jsx vào src/App.jsx

import Bai1 from "./Labs/Lab-2/Bai1";

function App() {

return (

<div>

<Bai1 />

</div>

);

}

export default App;


#### Bài 2 ( 2 điểm ): JSX với nhiều dòng và Wrapper


Yêu cầu:

Tạo giao diện hiển thị:

Một tiêu đề : “JSX với nhiều dòng”.

Một đoạn văn mô tả JSX.

Một bảng (table) với 3 hàng và 2 cột.

Thực hiện

Tạo file src/labs/lab-2/Bai2.jsx:

function Bai2() {

return (

<>

<h1>JSX với nhiều dòng</h1>

<p>JSX giúp bạn dễ dàng tạo UI trực quan với cú pháp quen thuộc.</p>

<table border="1" style={{ margin: "10px auto", width: "50%" }}>

<thead>

<tr>

<th>Cột 1</th>

<th>Cột 2</th>

</tr>

</thead>

<tbody>

<tr>

<td>Hàng 1, Cột 1</td>

<td>Hàng 1, Cột 2</td>

</tr>

<tr>

<td>Hàng 2, Cột 1</td>

<td>Hàng 2, Cột 2</td>

</tr>

<tr>

<td>Hàng 3, Cột 1</td>

<td>Hàng 3, Cột 2</td>

</tr>

</tbody>

</table>

</>

);

}

export default Bai2;

Gọi component Bai2.jsx trong App.jsx

import Bai2 from "./Labs/Lab-2/Bai2";

function App() {

return (

<div>

<Bai2 />

</div>

);

}

export default App;


### PHẦN II: Component nâng cao - Props



#### Bài 3 ( 3 điểm ): Tạo Component và Nested Component


Yêu cầu:

Tạo 2 component:

Header.jsx: Hiển thị “Welcome to ReactJS Lab”.

Footer.jsx: Hiển thị “Created by Nguyen Van A”.

Sử dụng React-Bootstrap để định dạng.

Thực hiện

Tạo file src/labs/lab-2/Header.jsx:

import { Navbar } from "react-bootstrap";

function Header() {

return (

<Navbar bg="dark" variant="dark">

<Navbar.Brand href="#home">Welcome to ReactJS Lab</Navbar.Brand>

</Navbar>

);

}

export default Header;

Tạo file src/labs/lab-2/Footer.jsx:

import { Container } from "react-bootstrap";

function Footer() {

return (

<Container fluid className="bg-dark text-white text-center py-3">

<p>Created by Nguyen Van A</p>

</Container>

);

}

export default Footer;

Tạo file src/labs/lab-2/Bai3.jsx:

import Header from "./Header";

import Footer from "./Footer";

function Bai3() {

return (

<div>

<Header />

<Footer />

</div>

);

}

export default Bai3;

Sử dụng Bai3 trong src/App.jsx:

import Bai3 from "./Labs/Lab-2/Bai3";

function App() {

return (

<div>

<Bai3 />

</div>

);

}

export default App;


#### Bài 4 ( 3 điểm ):  Props và Props Children


Yêu cầu:

Tạo component Card.jsx nhận các props:

title (tiêu đề).

content (nội dung).

Hiển thị danh sách 3 thẻ (cards) với nội dung khác nhau.

Sử dụng props.children để thêm nội dung con.

Thực hiện

Tạo file src/labs/lab-2/Card.jsx:

function Card({ title, content, children }) {

return (

<div

style={{

border: "1px solid #ccc",

margin: "10px",

padding: "10px",

borderRadius: "5px",

}}

>

<h3>{title}</h3>

<p>{content}</p>

{children && <div>{children}</div>}

</div>

);

}

export default Card;

Tạo file src/labs/lab-2/Bai4.jsx

import Card from "./Card";

function Bai4() {

return (

<div>

<Card title="Card 1" content="Đây là nội dung thẻ 1" />

<Card title="Card 2" content="Đây là nội dung thẻ 2" />

<Card title="Card 3" content="Đây là nội dung thẻ 3">

<p>Nội dung con của thẻ 3.</p>

</Card>

</div>

);

}

export default Bai4;

Nhúng component Bai4.jsx vào App.js

import Bai4 from "./Labs/Lab-2/Bai4";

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