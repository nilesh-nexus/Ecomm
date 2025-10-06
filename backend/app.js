require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Register, Login, UpdateProfile, ChangePassword} = require('./routes/auth');
const verifyToken = require('./middleware/verifyToken');
const { getUserByEmail } = require('./models/userModel');
const { getCategory, getCategoryBySlug } = require('./routes/category');
const { getAddressById, getAddress, updateAddressById, deleteById, addAddress } = require('./routes/addressBook');
const { getProduct } = require('./routes/product');
const cookieParser = require("cookie-parser");
const Razorpay = require('razorpay');
const crypto = require("crypto");
const {getSubTotal,cartLineItem,getGrandTotal,generateReceiptId} = require('./routes/cart');
const {orderModel, updateOrder, getConfirmOrder, getOrders} = require('./routes/order');
const {createPaymentModel,updatePaymentModel} = require('./routes/payment');
const {shippingModel} = require('./routes/shipping');
const {getCarouselBySlug} = require('./routes/carousel');
const {changePassword} = require('./routes/password');
const app = express();
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'],
    credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

app.listen(PORT, () => {
    console.log("Server Listening on PORT:", PORT);
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await Login(email, password);
        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 1000
        });

        res.json(result);
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

app.post('/register', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const result = await Register(firstName, lastName, email, password);
        res.json(result);
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

app.get('/dashboard', verifyToken, async(req, res) => {
    const profile = await getUserByEmail(req.user.email);
    res.json({ message: `Welcome, ${req.user.email}`,profile: profile.rows[0] });
});

app.patch('/profileUpdate', verifyToken, async(req, res) => {
    const {firstName, lastName, phone} = req.body;
    const result = await UpdateProfile(firstName, lastName, phone, req.user.email)
    res.json(result);
});

app.patch('/changePassword', verifyToken, async(req, res) => {
    const {currentPassword, newPassword} = req.body;
    const result = await ChangePassword(currentPassword, newPassword, req.user.email)
    res.json(result);
});

app.get('/category', async(req,res) => {
    try {
        const result = await getCategory();
        res.json(result)
    } catch (error) {
        console.error(error);
        res.status(500).json({  error: error.message  });
    }
});

app.get('/category/:slug', async (req, res) => {
    try {
        const { slug } = req.params;
        const result = await getCategoryBySlug(slug);
        res.json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({  error: error.message  });
    }
});

app.get('/product/:pid', async (req,res) => {
    try {
        const {pid} = req.params;
        const result = await getProduct(pid);
        res.json(result);
    } catch (error) {   
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

app.get('/address', verifyToken, async (req, res) => {
    try {
        const user_id = req.user.id;
        // console.log('USER ID : '+user_id);
        const result = await getAddress(user_id);
        // console.log(result);
        res.json(result);
    } catch (error) {
        console.error(`ERROR IN ADDRESS : ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});


app.get('/getAddressByAddId/:addId', verifyToken, async (req, res) => {
    try {
        const {addId} = req.params;
        const result = await getAddressById(addId);
        res.json(result);
    } catch (error) {
        console.error(`ERROR IN ADDRESS : ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

app.patch('/updateAddress/:addId', verifyToken, async (req, res) => {
    try {
        const {addId} = req.params;
        const { address_line_1, address_line_2, city, state, postal_code, country } = req.body
        const result = await updateAddressById(address_line_1, address_line_2, city, state, postal_code, country, addId);
        res.json(result);
    } catch (error) {
        console.error(`ERROR IN ADDRESS : ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

app.post('/addAddress', verifyToken, async (req, res) => {
    try {
        const user_id = req.user.id;
        const { address_line_1, address_line_2, city, state, postal_code, country } = req.body
        const result = await addAddress(user_id, address_line_1, address_line_2, city, state, postal_code, country);
        res.json(result);
    } catch (error) {
        console.error(`ERROR IN ADDRESS : ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

app.delete('/deleteAddressById/:addId', verifyToken, async (req, res) => {
    try {
        const {addId} = req.params;
        const result = await deleteById(addId);
        res.json(result);
    } catch (error) {
        console.error(`ERROR IN ADDRESS : ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

app.post("/submit-checkout",verifyToken,async(req,res) =>{
    try{
        const user_id = req.user.id;
        const {cart,shippingAddress} = req.body;
        const cartLItem = cartLineItem(cart);
        const subTotal = await getSubTotal(cartLItem);
        const grandTotal = await getGrandTotal(subTotal);
        const receipt =  generateReceiptId();

        const result = await orderModel(cartLItem,grandTotal,user_id);
        const shipping = await shippingModel(shippingAddress, result.order.id);

        const razorPayOrder = await razorpay.orders.create({
            amount:Number(grandTotal) * 100,
            currency:'INR',
            receipt,
            payment_capture:1
        });
        await createPaymentModel(razorPayOrder,result.order.id,receipt,grandTotal);
        res.json({
            rzp_orderId: razorPayOrder.id,
            amount: grandTotal,
            order_id: result.order.id,
            currency: "INR",
            keyId: process.env.RAZORPAY_KEY_ID
        });
    }catch(error){
        console.error(error);
        res.status(500).json({ error: "Order creation failed" });
    }
});

app.post("/api/verify-payment", async (req, res) => {
    try {
        console.log(JSON.stringify(req.body));
        const { razorpayPaymentId, razorpayOrderId, razorpaySignature, order_id } = req.body;
        const expected = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpayOrderId}|${razorpayPaymentId}`)
            .digest("hex");

        if (expected !== razorpaySignature) {
        return res
            .status(400)
            .json({ isOk: false, message: "Signature mismatch" });
        }
        await updateOrder(order_id,'paid')
        await updatePaymentModel(razorpayPaymentId, razorpaySignature, order_id);
        res.json({ isOk: true, message: "Payment verified" });
  } catch (error) {
    console.error("Error in Verify Payment", error);
    res.status(500).json({ isOk: false, message: "Server error" });
  }
});

app.get('/order-confirmation/:orderId', async(req, res) => {
  try {
    const { orderId } = req.params;
    const result = await getConfirmOrder(orderId);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/orders',verifyToken, async(req, res) => {
  try {
    const user_id = req.user.id;
    const result = await getOrders(user_id);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.get('/getCarousel/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const result = await getCarouselBySlug(slug);

    if (!result.success && result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Carousel not found' });
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.post('/validate-email',async (req, res) => {
    try{
        const {email} = req.body;
        const result = await getUserByEmail(email);

        if (!result || result.rowCount === 0) {
            return res.json({
                isValid: false,
                msg: "Account does not exist"
            });
        }
        return res.json({
            isValid: true,
            msg: "Account exists"
        });

    } catch (error) {
        console.error("ERROR IN /validate-email:", error);
        return res.status(500).json({
            isValid: false,
            msg: "Internal server error"
        });
    }
});

app.post('/change-password',async (req,res) => {
    try{
        const {email,password} = req.body;
        const result = await changePassword(email,password);
        res.json(result);
    }catch(error){
        console.log(`ERROR IN CHANGE PASSWORD: ${error}`);
        res.status(500).json({ error: 'Internal Server Error' })
    }
});

app.post('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict',
    });
    return res.json({ success: true, message: 'Logged out successfully' });
});
