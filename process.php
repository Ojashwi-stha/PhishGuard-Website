<?php
$name = htmlspecialchars($_POST['visitor_name'] ?? 'Friend');
$rating = htmlspecialchars($_POST['clarity_rating'] ?? 'Not selected');
$comments = htmlspecialchars($_POST['comments'] ?? '');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You | Phish Guard</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container" style="padding: 3rem 0;">
    <section class="hero">
      <span class="pill-tag">Feedback Received</span>
      <h1>Thanks for Your Feedback, <?php echo $name !== '' ? $name : 'Friend'; ?>!</h1>
      <p><strong>Clarity Rating:</strong> <?php echo $rating; ?></p>
      <p><strong>Your Comments:</strong> <?php echo $comments; ?></p>
      <a class="btn btn-primary" href="index.html">Return to Phish Guard Home</a>
    </section>
  </main>
</body>
</html>