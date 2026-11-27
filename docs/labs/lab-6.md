# LAB 6

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 6.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu tổng quan về React Router DOM và cấu trúc cơ bản của nó.

Làm quen với Nested Routes và cách truyền tham số vào các route.

Sử dụng các hook: useNavigate, useParams, useSearchParams để điều hướng và xử lý tham số URL.

Cài đặt và sử dụng json-server-auth để tạo hệ thống đăng ký, đăng nhập, và đăng xuất cơ bản.

Hạn chế truy cập vào các route bảo mật dựa trên trạng thái đăng nhập của người dùng.


## NỘI DUNG



### PHẦN I: React Router DOM



#### Bài 1 Cấu trúc cơ bản của React Router DOM ( 2 điểm ):


Yêu cầu:

1. Cài đặt và sử dụng React Router DOM.

2. Tạo các route cơ bản cho trang chủ và trang chi tiết bài viết.

3. Sử dụng Link để điều hướng giữa các trang.

Hướng dẫn:

Cài đặt React Router DOM:

npm install react-router-dom

2. Tạo file src/labs/lab-6/Bai1.jsx với nội dung sau:

import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";

import { Container, Button } from "react-bootstrap";

function Home() {

return (

<Container className="mt-5">

<h3>Trang Chủ</h3>

<p>Chào mừng bạn đến với ứng dụng React!</p>

<Link to="/post/1">

<Button variant="primary">Xem bài viết 1</Button>

</Link>

</Container>

);

}

function Post({ id }) {

return (

<Container className="mt-5">

<h3>Bài viết {id}</h3>

<p>Đây là nội dung chi tiết của bài viết {id}.</p>

<Link to="/">

<Button variant="secondary">Trở về trang chủ</Button>

</Link>

</Container>

);

}

function Bai1() {

return (

<Router>

<Routes>

<Route path="/" element={<Home />} />

<Route path="/post/:id" element={<Post />} />

</Routes>

</Router>

);

}

export default Bai1;


#### Bài 2 Nested Routes và Truyền tham số vào Routes ( 2 điểm ):


Yêu cầu:

1. Sử dụng Nested Routes để hiển thị các phần con của một trang.

2. Truyền tham số URL vào route con và hiển thị nội dung tương ứng.

Hướng dẫn:

1. Tạo file src/labs/lab-6/Bai2.jsx:

import { BrowserRouter as Router, Route, Routes, Link, useParams } from "react-router-dom";

import { Container, Button } from "react-bootstrap";

function Home() {

return (

<Container className="mt-5">

<h3>Trang Chủ</h3>

<Link to="about">

<Button variant="primary">Đi đến About</Button>

</Link>

</Container>

);

}

function About() {

return (

<Container className="mt-5">

<h3>Giới thiệu</h3>

<p>Đây là phần giới thiệu của ứng dụng.</p>

</Container>

);

}

function Bai2() {

return (

<Router>

<Routes>

<Route path="/" element={<Home />} />

<Route path="about" element={<About />} />

</Routes>

</Router>

);

}

export default Bai2;


### PHẦN II:  Authentication với json-server-auth



#### Bài 3 Sử dụng useNavigate, useParams, useSearchParams ( 3 điểm ):


Yêu cầu:

1. Hiểu và sử dụng các hook useNavigate, useParams, và useSearchParams trong React Router.

2. Xây dựng một trang mà người dùng có thể tìm kiếm và điều hướng tới kết quả tìm kiếm.

Hướng dẫn:

1. Tạo file src/labs/lab-6/Bai3.jsx:

import {

BrowserRouter as Router,

Routes,

Route,

useNavigate,

useParams,

useSearchParams,

Link,

} from "react-router-dom";

import { Container, Button, Form } from "react-bootstrap";

function Home() {

const [searchParams, setSearchParams] = useSearchParams();

const searchTerm = searchParams.get("search") || "";

const navigate = useNavigate();

const handleSearch = (e) => {

e.preventDefault();

const query = e.target.search.value;

setSearchParams({ search: query });

navigate(`/?search=${query}`);

};

return (

<Container className="mt-5">

<h3>Trang Chủ</h3>

<Form onSubmit={handleSearch}>

<Form.Control

type="text"

name="search"

defaultValue={searchTerm}

placeholder="Tìm kiếm..."

/>

<Button type="submit" variant="primary" className="mt-3">

Tìm kiếm

</Button>

</Form>

<p>Từ khóa tìm kiếm: {searchTerm}</p>

</Container>

);

}

function SearchResults() {

const { searchTerm } = useParams();

return (

<Container className="mt-5">

<h3>Kết quả tìm kiếm cho "{searchTerm}"</h3>

<p>Hiển thị kết quả tìm kiếm cho từ khóa {searchTerm}</p>

<Link to="/">

<Button variant="secondary">Trở về</Button>

</Link>

</Container>

);

}

function Bai3() {

return (

<Router>

<Routes>

<Route path="/" element={<Home />} />

<Route path="search/:searchTerm" element={<SearchResults />} />

</Routes>

</Router>

);

}

export default Bai3;


#### Bài 4 Cài đặt json-server và json-server-auth ( 3 điểm ):


Yêu cầu:

Cài đặt và sử dụng json-server-auth để tạo hệ thống đăng ký và đăng nhập.

Tạo các trang đăng ký và đăng nhập cho người dùng.

3. Thực hiện đăng ký và đăng nhập bằng API của json-server.

Hướng dẫn:

Cài đặt json-server-auth:

npm install json-server json-server-auth

Cấu hình json-server và tạo file db.json:

{

"posts": [],

"users": []

}

Tạo file src/labs/lab-6/Authentication.jsx với nội dung sau:

import { useState } from "react";

import { useForm } from "react-hook-form";

import { Button, Container, Form } from "react-bootstrap";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Authentication() {

const {

register,

handleSubmit,

formState: { errors },

} = useForm();

const navigate = useNavigate();

const [isLogin, setIsLogin] = useState(true); // Dùng state để chuyển đổi giữa đăng nhập và đăng ký

// Xử lý đăng nhập

const handleLogin = async (data) => {

try {

const response = await axios.post("http://localhost:3000/login", data);

if (response.data) {

alert("Đăng nhập thành công!");

navigate("/");

}

} catch (error) {

alert("Đăng nhập thất bại.");

}

};

// Xử lý đăng ký

const handleRegister = async (data) => {

try {

const response = await axios.post("http://localhost:3000/register", data);

if (response.data) {

alert("Đăng ký thành công!");

setIsLogin(true); // Chuyển qua màn hình đăng nhập sau khi đăng ký thành công

}

} catch (error) {

alert("Đăng ký thất bại.");

}

};

// Chọn phương thức đăng ký hoặc đăng nhập

const onSubmit = isLogin ? handleLogin : handleRegister;

return (

<Container className="mt-5">

<h3>{isLogin ? "Đăng Nhập" : "Đăng Ký"}</h3>

<Form onSubmit={handleSubmit(onSubmit)}>

<Form.Group className="mb-3">

<Form.Label>Email</Form.Label>

<Form.Control

type="email"

placeholder="Nhập email"

{...register("email", {

required: "Email không được để trống",

pattern: {

value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

message: "Email không đúng định dạng",

},

})}

/>

{errors.email && <p className="text-danger">{errors.email.message}</p>}

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Mật khẩu</Form.Label>

<Form.Control

type="password"

placeholder="Nhập mật khẩu"

{...register("password", {

required: "Mật khẩu không được để trống",

minLength: { value: 6, message: "Mật khẩu phải có ít nhất 6 ký tự" },

})}

/>

{errors.password && <p className="text-danger">{errors.password.message}</p>}

</Form.Group>

<Button variant="primary" type="submit">

{isLogin ? "Đăng Nhập" : "Đăng Ký"}

</Button>

</Form>

<Button variant="link" onClick={() => setIsLogin(!isLogin)} className="mt-3">

{isLogin ? "Chưa có tài khoản? Đăng ký ngay" : "Đã có tài khoản? Đăng nhập"}

</Button>

</Container>

);

}

export default Authentication;


#### Bài 5: Giảng viên cho thêm


** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---