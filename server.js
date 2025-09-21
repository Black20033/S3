// خادم Node.js لمعالجة الدفع المباشر
const express = require('express');
const { Client, Environment } = require('squareup');
const path = require('path');
const app = express();

// إعداد Square
const client = new Client({
    accessToken: 'EAAAl3IPAqXza9o8zw7e6zk__cFD8xJpNnP_FvDotjFE1FRebIBWDZYp1S6kIY5s',
    environment: Environment.Sandbox
});

const paymentsApi = client.paymentsApi;

app.use(express.json());
app.use(express.static('.'));

// معالجة الدفع
app.post('/process-payment', async (req, res) => {
    const { token, amount, items } = req.body;
    
    try {
        const payment = {
            sourceId: token,
            amountMoney: {
                amount: Math.round(amount * 100), // تحويل لسنت
                currency: 'USD'
            },
            idempotencyKey: Date.now().toString()
        };
        
        const response = await paymentsApi.createPayment(payment);
        
        if (response.result.payment.status === 'COMPLETED') {
            // الدفع نجح
            res.json({
                success: true,
                paymentId: response.result.payment.id,
                message: 'تم الدفع بنجاح!'
            });
        } else {
            res.json({
                success: false,
                message: 'فشل في معالجة الدفع'
            });
        }
    } catch (error) {
        console.error('خطأ في الدفع:', error);
        res.json({
            success: false,
            message: 'حدث خطأ في الدفع'
        });
    }
});

app.listen(3000, () => {
    console.log('الخادم يعمل على http://localhost:3000');
});