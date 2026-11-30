// BUS BOOKING WEBSITE - COMPLETE JAVASCRIPT

const $ = (id) => document.getElementById(id);

// ===============================
// SET MINIMUM JOURNEY DATE
// ===============================

const dateInput = $("journeyDate");

if (dateInput) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);

  dateInput.min = localDate;
}

// ===============================
// HOME PAGE - SEARCH BUS
// ===============================

const searchForm = $("searchForm");

if (searchForm) {
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const from = $("fromCity").value;
    const to = $("toCity").value;
    const date = $("journeyDate").value;

    if (from === to) {
      alert("Please select two different cities.");
      return;
    }

    if (!date) {
      alert("Please select journey date.");
      return;
    }

    localStorage.setItem("busFrom", from);
    localStorage.setItem("busTo", to);
    localStorage.setItem("busDate", date);

    // Clear old booking information
    localStorage.removeItem("busSeats");
    localStorage.removeItem("busFare");
    localStorage.removeItem("passengerDetails");
    localStorage.removeItem("bookingNumber");
    localStorage.removeItem("bookingStatus");
    localStorage.removeItem("paymentMethod");

    window.location.href = "booking.html";
  });
}

// ===============================
// BOOKING PAGE - SEAT SELECTION
// ===============================

const seatGrid = $("seatGrid");

if (seatGrid) {
  const bookedSeats = [4, 8, 17, 22];
  const selectedSeats = new Set();

  // Create 24 seats
  for (let number = 1; number <= 24; number++) {
    const seat = document.createElement("button");

    seat.type = "button";
    seat.className = "seat";
    seat.textContent = number;

    if (bookedSeats.includes(number)) {
      seat.classList.add("booked");
      seat.disabled = true;
      seat.title = "Already booked";
    } else {
      seat.addEventListener("click", function () {
        if (selectedSeats.has(number)) {
          selectedSeats.delete(number);
          seat.classList.remove("selected");
        } else {
          selectedSeats.add(number);
          seat.classList.add("selected");
        }

        const total = selectedSeats.size * 650;

        if ($("seatCount")) {
          $("seatCount").textContent = selectedSeats.size;
        }

        if ($("totalPrice")) {
          $("totalPrice").textContent = "₹" + total;
        }

        const seatsArray = [...selectedSeats].sort((a, b) => a - b);
        const seatsString = seatsArray.join(",");

        // Save seats in both formats for compatibility
        localStorage.setItem("busSeats", seatsString);
        localStorage.setItem(
          "selectedSeats",
          JSON.stringify(seatsArray)
        );

        localStorage.setItem("busFare", total);
      });
    }

    seatGrid.appendChild(seat);
  }

  // Display journey details
  if ($("bookingFrom")) {
    $("bookingFrom").textContent =
      localStorage.getItem("busFrom") || "Ahmedabad";
  }

  if ($("bookingTo")) {
    $("bookingTo").textContent =
      localStorage.getItem("busTo") || "Mumbai";
  }

  if ($("bookingDate")) {
    $("bookingDate").textContent =
      localStorage.getItem("busDate") || "Not selected";
  }

  // Continue to passenger page
  const continueBooking = $("continueBooking");

  if (continueBooking) {
    continueBooking.addEventListener("click", function () {
      if (selectedSeats.size === 0) {
        alert("Please select at least one seat.");
        return;
      }

      window.location.href = "passenger.html";
    });
  }
}

// ===============================
// PASSENGER PAGE
// ===============================

const passengerForm = $("passengerForm");

if (passengerForm) {
  passengerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const passengerCards = document.querySelectorAll(".passenger-box");
    const passengers = [];

    passengerCards.forEach((card, index) => {
      const name = card.querySelector(".p-name");
      const age = card.querySelector(".p-age");
      const gender = card.querySelector(".p-gender");
      const mobile = card.querySelector(".p-mobile");

      passengers.push({
        passengerNo: index + 1,
        name: name ? name.value.trim() : "",
        age: age ? age.value.trim() : "",
        gender: gender ? gender.value : "",
        mobile: mobile ? mobile.value.trim() : ""
      });
    });

    if (passengers.length === 0) {
      alert("Please enter passenger details.");
      return;
    }

    localStorage.setItem(
      "passengerDetails",
      JSON.stringify(passengers)
    );

    alert("Passenger details saved successfully!");

    // Next page: Booking Summary
    window.location.href = "summary.html";
  });
}

// ===============================
// SUMMARY PAGE
// ===============================

if ($("summaryFrom")) {
  $("summaryFrom").textContent =
    localStorage.getItem("busFrom") || "-";

  $("summaryTo").textContent =
    localStorage.getItem("busTo") || "-";

  $("summaryDate").textContent =
    localStorage.getItem("busDate") || "-";

  $("summarySeats").textContent =
    localStorage.getItem("busSeats") || "-";

  $("summaryFare").textContent =
    "₹" + (localStorage.getItem("busFare") || "0");

  const passengers = JSON.parse(
    localStorage.getItem("passengerDetails") || "[]"
  );

  const passengerList = $("summaryPassengers");

  if (passengerList) {
    passengerList.innerHTML = "";

    passengers.forEach((passenger) => {
      const div = document.createElement("div");

      div.innerHTML = `
        <p><strong>Name:</strong> ${passenger.name}</p>
        <p><strong>Age:</strong> ${passenger.age}</p>
        <p><strong>Gender:</strong> ${passenger.gender}</p>
        <p><strong>Mobile:</strong> ${passenger.mobile}</p>
        <hr>
      `;

      passengerList.appendChild(div);
    });
  }

  const summaryContinue = $("summaryContinue");

  if (summaryContinue) {
    summaryContinue.addEventListener("click", function () {
      window.location.href = "payment.html";
    });
  }
}

// ===============================
// PAYMENT PAGE
// ===============================

if ($("confirmBooking")) {
  const from = localStorage.getItem("busFrom") || "-";
  const to = localStorage.getItem("busTo") || "-";
  const date = localStorage.getItem("busDate") || "-";
  const seats = localStorage.getItem("busSeats") || "-";
  const fare = localStorage.getItem("busFare") || "0";

  const passengers = JSON.parse(
    localStorage.getItem("passengerDetails") || "[]"
  );

  if ($("fromCity")) {
    $("fromCity").textContent = from;
  }

  if ($("toCity")) {
    $("toCity").textContent = to;
  }

  if ($("journeyDate")) {
    $("journeyDate").textContent = date;
  }

  if ($("seatNumbers")) {
    $("seatNumbers").textContent = seats;
  }

  if ($("passengerName")) {
    $("passengerName").textContent =
      passengers.length > 0 ? passengers[0].name : "Not Available";
  }

  if ($("totalAmount")) {
    $("totalAmount").textContent = "₹" + fare;
  }

  $("confirmBooking").addEventListener("click", function () {
    if (passengers.length === 0) {
      alert("Passenger details missing. Please enter them again.");
      window.location.href = "passenger.html";
      return;
    }

    // Demo booking confirmation
    localStorage.setItem("bookingStatus", "Confirmed");

    if (!localStorage.getItem("bookingNumber")) {
      localStorage.setItem(
        "bookingNumber",
        "BB" + Math.floor(100000 + Math.random() * 900000)
      );
    }

    // Save selected demo payment method
    const paymentMethod =
      document.querySelector('input[name="paymentMethod"]:checked');

    localStorage.setItem(
      "paymentMethod",
      paymentMethod ? paymentMethod.value : "Demo Payment"
    );

    window.location.href = "receipt.html";
  });
}

// ===============================
// RECEIPT PAGE
// ===============================

if ($("receiptFrom")) {
  $("receiptFrom").textContent =
    localStorage.getItem("busFrom") || "Ahmedabad";

  $("receiptTo").textContent =
    localStorage.getItem("busTo") || "Mumbai";

  $("receiptDate").textContent =
    localStorage.getItem("busDate") || "Not selected";

  $("receiptSeats").textContent =
    localStorage.getItem("busSeats") || "Not selected";

  $("receiptFare").textContent =
    "₹" + (localStorage.getItem("busFare") || "0");

  // Booking number
  if ($("bookingNumber")) {
    let bookingNumber = localStorage.getItem("bookingNumber");

    if (!bookingNumber) {
      bookingNumber =
        "BB" + Math.floor(100000 + Math.random() * 900000);

      localStorage.setItem("bookingNumber", bookingNumber);
    }

    $("bookingNumber").textContent = bookingNumber;
  }

  // Passenger information
  const passengers = JSON.parse(
    localStorage.getItem("passengerDetails") || "[]"
  );

  const passengerName = $("passengerName");

  if (passengerName && passengers.length > 0) {
    passengerName.value = passengers[0].name || "";
  }

  // Booking status
  if ($("paymentStatus")) {
    $("paymentStatus").textContent =
      localStorage.getItem("bookingStatus") || "Pending";
  }

  // Payment method
  if ($("receiptPaymentMethod")) {
    $("receiptPaymentMethod").textContent =
      localStorage.getItem("paymentMethod") || "Demo Payment";
  }

  // Display all passengers if receipt has a passenger list container
  if ($("receiptPassengers")) {
    $("receiptPassengers").innerHTML = "";

    passengers.forEach((passenger) => {
      const div = document.createElement("div");

      div.innerHTML = `
        <p><strong>Name:</strong> ${passenger.name}</p>
        <p><strong>Age:</strong> ${passenger.age}</p>
        <p><strong>Gender:</strong> ${passenger.gender}</p>
        <p><strong>Mobile:</strong> ${passenger.mobile}</p>
        <hr>
      `;

      $("receiptPassengers").appendChild(div);
    });
  }
}

// ===============================
// CONTACT PAGE - DEMO FORM
// ===============================

const contactForm = $("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if ($("contactMessage")) {
      $("contactMessage").textContent =
        "Thank you! Your demo message has been submitted.";
    }

    contactForm.reset();
  });
}