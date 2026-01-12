const orderEmailTemplate = (order) => {
  const itemsHtml = order.orderItems
    .map(
      (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.size}</td>
        <td>${item.quantity}</td>
        <td>Rs. ${item.price}</td>
      </tr>
    `
    )
    .join("");

  return `
    <h2>Thank you for your order!</h2>
    <p><strong>Order ID:</strong> ${order._id}</p>
    <p><strong>Order Date:</strong> ${order.orderDate.toDateString()}</p>

    <table border="1" cellpadding="8" cellspacing="0">
      <tr>
        <th>Product</th>
        <th>Size</th>
        <th>Qty</th>
        <th>Price</th>
      </tr>
      ${itemsHtml}
    </table>

    <h3>Total: Rs. ${order.totalPrice}</h3>

    <p>We hope to see you again soon!</p>
  `;
};

module.exports = orderEmailTemplate;
