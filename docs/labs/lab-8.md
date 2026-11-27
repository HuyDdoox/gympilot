# LAB 8

> **Nguồn**: Đề bài gốc tại `docs/labs/docx/Lab 8.docx`


## MỤC TIÊU:


Kết thúc bài thực hành này bạn có khả năng

Hiểu sự khác biệt giữa Client State và Server State.

Sử dụng useQuery và useMutation để call API và quản lý dữ liệu trong ứng dụng React.

Thực hiện các bước deploy một dự án React lên Netlify.


## NỘI DUNG



### PHẦN I: React Query



#### Bài 1 -  Cấu hình router ( 2 điểm ):


Yêu cầu:

1. Cấu hình React Router để có 3 route:

- /: Trang quản lý sản phẩm.

- /add-product: Trang thêm sản phẩm mới.

- /edit-product/:id: Trang cập nhật sản phẩm theo ID.

2. Sử dụng useNavigate để điều hướng sau khi thao tác thêm hoặc cập nhật sản phẩm.

Hướng dẫn:

1. Cấu hình Router trong App.js để định tuyến giữa các trang.

2. Đảm bảo điều hướng chính xác giữa các trang khi thêm hoặc cập nhật sản phẩm.

import React from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import ManageProduct from "./labs/lab-10/ManageProduct";

import AddProduct from "./labs/lab-10/AddProduct";

import EditProduct from "./labs/lab-10/EditProduct";

function App() {

return (

<Router>

<Routes>

<Route path="/" element={<ManageProduct />} />

<Route path="/add-product" element={<AddProduct />} />

<Route path="/edit-product/:id" element={<EditProduct />} />

</Routes>

</Router>

);

}

export default App;


#### Bài 2 - sử dụng useQuery và useMutation ( 2 điểm ):


Yêu cầu:

1. Hiển thị danh sách sản phẩm lấy từ API json-server.

2. Mỗi sản phẩm có nút Xóa, khi nhấn vào nút này sẽ xóa sản phẩm khỏi danh sách và cập nhật lại giao diện.

3. Sử dụng React-Query để fetch và thao tác với API.

Hướng dẫn:

1. Sử dụng useQuery của React-Query để lấy dữ liệu sản phẩm từ API.

2. Sử dụng useMutation để xóa sản phẩm.

3. Hiển thị bảng sản phẩm với các thông tin: Tên sản phẩm, Giá, Số lượng.

4. Đảm bảo mỗi sản phẩm có một nút Xóa để xóa sản phẩm khi nhấn vào.

File: src/labs/lab-10/ManageProduct.jsx

import React from "react";

import { useQuery, useMutation, useQueryClient } from "react-query";

import axios from "axios";

import { Button, Table, Container } from "react-bootstrap";

import { Link } from "react-router-dom";

// Fetch sản phẩm

const fetchProducts = async () => {

const response = await axios.get("http://localhost:5000/products");

return response.data;

};

// Hàm xóa sản phẩm

const deleteProduct = async (id) => {

await axios.delete(`http://localhost:5000/products/${id}`);

};

function ManageProduct() {

const queryClient = useQueryClient();

// Fetch sản phẩm từ API

const { data: products, error, isLoading } = useQuery("products", fetchProducts);

// Mutation xóa sản phẩm

const deleteProductMutation = useMutation(deleteProduct, {

onSuccess: () => {

queryClient.invalidateQueries("products");

alert("Sản phẩm đã được xóa");

},

});

const handleDelete = (id) => {

deleteProductMutation.mutate(id);

};

if (isLoading) return <div>Đang tải...</div>;

if (error) return <div>Lỗi: {error.message}</div>;

return (

<Container className="mt-5">

<h2>Danh sách sản phẩm</h2>

<Link to="/add-product">

<Button variant="primary" className="mb-3">

Thêm sản phẩm

</Button>

</Link>

<Table striped bordered hover>

<thead>

<tr>

<th>Tên sản phẩm</th>

<th>Giá</th>

<th>Số lượng</th>

<th>Hành động</th>

</tr>

</thead>

<tbody>

{products.map((prod) => (

<tr key={prod.id}>

<td>{prod.name}</td>

<td>{prod.price}</td>

<td>{prod.quantity}</td>

<td>

<Link to={`/edit-product/${prod.id}`}>

<Button variant="warning" className="me-2">

Sửa

</Button>

</Link>

<Button variant="danger" onClick={() => handleDelete(prod.id)}>

Xóa

</Button>

</td>

</tr>

))}

</tbody>

</Table>

</Container>

);

}

export default ManageProduct;


#### Bài 3 - Thêm sản phẩm mới ( 2 điểm ):


Yêu cầu:

1. Tạo một form cho phép người dùng thêm sản phẩm mới.

2. Sử dụng React-Hook-Form để tạo form và kiểm tra dữ liệu.

3. Khi người dùng gửi form, gửi dữ liệu sản phẩm tới API json-server.

Hướng dẫn:

1. Sử dụng useMutation từ React-Query để gửi yêu cầu thêm sản phẩm.

2. Tạo một form với các trường: Tên sản phẩm, Giá, Số lượng.

3. Sau khi gửi form, điều hướng về trang danh sách sản phẩm.

File: src/labs/lab-10/AddProduct.jsx

import React, { useState } from "react";

import { useMutation, useQueryClient } from "react-query";

import axios from "axios";

import { Form, Button, Container } from "react-bootstrap";

import { useNavigate } from "react-router-dom";

// Hàm thêm sản phẩm

const addProduct = async (newProduct) => {

await axios.post("http://localhost:5000/products", newProduct);

};

function AddProduct() {

const [product, setProduct] = useState({ name: "", price: "", quantity: "" });

const queryClient = useQueryClient();

const navigate = useNavigate();

// Mutation thêm sản phẩm

const addProductMutation = useMutation(addProduct, {

onSuccess: () => {

queryClient.invalidateQueries("products");

navigate("/");

alert("Sản phẩm đã được thêm");

},

});

const handleChange = (e) => {

const { name, value } = e.target;

setProduct({ ...product, [name]: value });

};

const handleSubmit = (e) => {

e.preventDefault();

addProductMutation.mutate(product);

};

return (

<Container className="mt-5">

<h2>Thêm sản phẩm mới</h2>

<Form onSubmit={handleSubmit}>

<Form.Group className="mb-3">

<Form.Label>Tên sản phẩm</Form.Label>

<Form.Control

type="text"

name="name"

value={product.name}

onChange={handleChange}

/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Giá</Form.Label>

<Form.Control

type="number"

name="price"

value={product.price}

onChange={handleChange}

/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Số lượng</Form.Label>

<Form.Control

type="number"

name="quantity"

value={product.quantity}

onChange={handleChange}

/>

</Form.Group>

<Button variant="primary" type="submit">

Thêm sản phẩm

</Button>

</Form>

</Container>

);

}

export default AddProduct;


#### Bài 4 - Cập nhật sản phẩm ( 2 điểm ):


Yêu cầu:

1. Tạo một form cho phép người dùng cập nhật thông tin sản phẩm.

2. Dữ liệu sản phẩm sẽ được lấy từ API json-server theo ID sản phẩm.

3. Sau khi cập nhật thành công, điều hướng về trang danh sách sản phẩm.

Hướng dẫn:

1. Sử dụng useParams để lấy ID của sản phẩm từ URL.

2. Sử dụng useQuery để lấy dữ liệu sản phẩm hiện tại và hiển thị trong form.

3. Sử dụng useMutation để gửi yêu cầu cập nhật sản phẩm.

File: src/labs/lab-10/EditProduct.jsx

import React, { useState, useEffect } from "react";

import { useMutation, useQuery, useQueryClient } from "react-query";

import axios from "axios";

import { Form, Button, Container } from "react-bootstrap";

import { useNavigate, useParams } from "react-router-dom";

// Hàm lấy sản phẩm theo ID

const fetchProductById = async (id) => {

const response = await axios.get(`http://localhost:5000/products/${id}`);

return response.data;

};

// Hàm cập nhật sản phẩm

const updateProduct = async (updatedProduct) => {

await axios.put(`http://localhost:5000/products/${updatedProduct.id}`, updatedProduct);

};

function EditProduct() {

const [product, setProduct] = useState({ name: "", price: "", quantity: "" });

const { id } = useParams();

const queryClient = useQueryClient();

const navigate = useNavigate();

const { data, isLoading, error } = useQuery(["product", id], () => fetchProductById(id), {

onSuccess: (data) => {

setProduct(data);

},

});

// Mutation cập nhật sản phẩm

const updateProductMutation = useMutation(updateProduct, {

onSuccess: () => {

queryClient.invalidateQueries("products");

navigate("/");

alert("Sản phẩm đã được cập nhật");

},

});

const handleChange = (e) => {

const { name, value } = e.target;

setProduct({ ...product, [name]: value });

};

const handleSubmit = (e) => {

e.preventDefault();

updateProductMutation.mutate(product);

};

if (isLoading) return <div>Đang tải...</div>;

if (error) return <div>Lỗi: {error.message}</div>;

return (

<Container className="mt-5">

<h2>Cập nhật sản phẩm</h2>

<Form onSubmit={handleSubmit}>

<Form.Group className="mb-3">

<Form.Label>Tên sản phẩm</Form.Label>

<Form.Control

type="text"

name="name"

value={product.name}

onChange={handleChange}

/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Giá</Form.Label>

<Form.Control

type="number"

name="price"

value={product.price}

onChange={handleChange}

/>

</Form.Group>

<Form.Group className="mb-3">

<Form.Label>Số lượng</Form.Label>

<Form.Control

type="number"

name="quantity"

value={product.quantity}

onChange={handleChange}

/>

</Form.Group>

<Button variant="primary" type="submit">

Cập nhật sản phẩm

</Button>

</Form>

</Container>

);

}

export default EditProduct;


### PHẦN II: Deploy dự án React lên Netlify



#### Bài 5: Giới thiệu và cấu hình Netlify ( 2 điểm )Yêu cầu:


1. Cấu hình Netlify để triển khai dự án React.

2. Hướng dẫn từng bước triển khai ứng dụng React lên Netlify.

Hướng dẫn:

1. Tạo tài khoản Netlify: Truy cập Netlify và đăng ký tài khoản.

2. Cấu hình build dự án:

- Trong dự án React, mở package.json và thêm các thông tin build:

"scripts": {

"build": "react-scripts build",

"start": "react-scripts start",

"deploy": "netlify deploy --prod"

}

3. Đăng ký dự án lên Netlify:

- Đăng nhập vào Netlify.

- Click New site from Git.

- Chọn GitHub và kết nối repo của bạn.

- Cấu hình thông tin build: npm run build cho build script.

- Click Deploy site.

** Giảng viên có thể cho các bài tập phù hợp phục vụ assignment.

*** Yêu cầu nộp bài:

SV nén file (hoặc share thư mục google drive ) bao gồm các yêu cầu đã thực hiện

trên, nộp LMS đúng thời gian quy định của giảng viên. KHÔNG NỘP BÀI COI NHƯ KHÔNG CÓ ĐIỂM

- Hết ---