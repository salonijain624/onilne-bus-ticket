
// ===============================
// BUS BOOKING WEBSITE - SCRIPT
// ===============================

// 1. HOME PAGE - SEARCH BUS
/*
const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const from = document.getElementById("fromCity").value;
        const to = document.getElementById("toCity").value;
        const date = document.getElementById("journeyDate").value;

        if (from === to) {
            alert("Source and destination cannot be same!");
            return;
        }

        localStorage.setItem("busFrom", from);
        localStorage.setItem("busTo", to);
        localStorage.setItem("busDate", date);

        // Clear previous booking details
        localStorage.removeItem("busSeats");
        localStorage.removeItem("selectedSeats");
        localStorage.removeItem("busFare");
        localStorage.removeItem("passengerDetails");
        localStorage.removeItem("bookingNumber");
        localStorage.removeItem("bookingStatus");
        localStorage.removeItem("paymentMethod");

        window.location.href = "booking.html";
    });
}


// ===============================
// 2. BOOKING PAGE - SEAT SELECTION
// ===============================

const seatGrid = document.getElementById("seatGrid");

if (seatGrid) {
    const bookedSeats = [4, 8, 17, 22];
    const selectedSeats = new Set();

    for (let i = 1; i <= 24; i++) {
        const seat = document.createElement("button");
        seat.className = "seat";
        seat.textContent = i;
        seat.type = "button";

        if (bookedSeats.includes(i)) {
            seat.classList.add("booked");
            seat.disabled = true;
        }

        seat.addEventListener("click", function () {
            if (bookedSeats.includes(i)) return;

            if (selectedSeats.has(i)) {
                selectedSeats.delete(i);
                seat.classList.remove("selected");
            } else {
                selectedSeats.add(i);
                seat.classList.add("selected");
            }

            updateSeatDetails();
        });

        seatGrid.appendChild(seat);
    }

    function updateSeatDetails() {
        const seats = Array.from(selectedSeats);

        localStorage.setItem("busSeats", seats.join(","));
        localStorage.setItem("selectedSeats", JSON.stringify(seats));

        const seatCount = document.getElementById("seatCount");
        const totalPrice = document.getElementById("totalPrice");

        if (seatCount) {
            seatCount.textContent = seats.length;
        }

        const fare = seats.length * 500;

        if (totalPrice) {
            totalPrice.textContent = fare;
        }

        localStorage.setItem("busFare", fare);
    }

    const continueBooking = document.getElementById("continueBooking");

    if (continueBooking) {
        continueBooking.addEventListener("click", function () {
            if (selectedSeats.size === 0) {
                alert("Please select at least one seat!");
                return;
            }

            window.location.href = "passenger.html";
        });
    }
}


// ===============================
// 3. PASSENGER PAGE
// ===============================

const passengerForm = document.getElementById("passengerForm");

if (passengerForm) {

    const passengersWrapper =
        document.getElementById("passengersWrapper");

    const addPassengerBtn =
        document.getElementById("addPassengerBtn");

    let seats = JSON.parse(
        localStorage.getItem("selectedSeats") || "[]"
    );

    // Fallback if selectedSeats is unavailable
    if (!seats.length) {
        const savedSeats = localStorage.getItem("busSeats") || "";
        seats = savedSeats
            .split(",")
            .filter(Boolean);
    }

    // Create passenger cards
    function createPassengerCard(number, seat) {
        const box = document.createElement("div");
        box.className = "passenger-box";

        box.innerHTML = `
            <h3>Passenger ${number} - Seat ${seat}</h3>

            <label>Full Name</label>
            <input type="text" class="p-name"
                   placeholder="Enter full name" required>

            <label>Age</label>
            <input type="number" class="p-age"
                   placeholder="Enter age" min="1" max="100" required>

            <label>Gender</label>
            <select class="p-gender" required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>

            <label>Mobile Number</label>
            <input type="tel" class="p-mobile"
                   placeholder="10 digit mobile number"
                   pattern="[0-9]{10}" maxlength="10" required>
        `;

        passengersWrapper.appendChild(box);
    }

    // Create cards according to selected seats
    if (passengersWrapper) {
        passengersWrapper.innerHTML = "";

        if (seats.length > 0) {
            seats.forEach((seat, index) => {
                createPassengerCard(index + 1, seat);
            });
        } else {
            createPassengerCard(1, "N/A");
        }
    }

    // Add passenger card button
    if (addPassengerBtn) {
        addPassengerBtn.addEventListener("click", function () {
            const nextNumber =
                passengersWrapper.children.length + 1;

            createPassengerCard(nextNumber, "Extra");
        });
    }

    // Save passenger details
    passengerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const boxes =
            document.querySelectorAll(".passenger-box");

        const passengerDetails = [];

        for (let i = 0; i < boxes.length; i++) {
            const name = boxes[i]
                .querySelector(".p-name").value.trim();

            const age = boxes[i]
                .querySelector(".p-age").value;

            const gender = boxes[i]
                .querySelector(".p-gender").value;

            const mobile = boxes[i]
                .querySelector(".p-mobile").value.trim();

            if (!name || !age || !gender || !mobile) {
                alert("Please fill all passenger details!");
                return;
            }

            passengerDetails.push({
                passengerNo: i + 1,
                name: name,
                age: age,
                gender: gender,
                mobile: mobile
            });
        }

        localStorage.setItem(
            "passengerDetails",
            JSON.stringify(passengerDetails)
        );

        alert("Passenger details saved successfully!");

        window.location.href = "summary.html";
    });
}


// ===============================
// 4. SUMMARY PAGE
// ===============================

const summaryContinue =
    document.getElementById("summaryContinue");

if (summaryContinue) {
    const from = localStorage.getItem("busFrom") || "";
    const to = localStorage.getItem("busTo") || "";
    const date = localStorage.getItem("busDate") || "";
    const seats = localStorage.getItem("busSeats") || "";
    const fare = localStorage.getItem("busFare") || "0";

    const passengerDetails = JSON.parse(
        localStorage.getItem("passengerDetails") || "[]"
    );

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("summaryFrom", from);
    setText("summaryTo", to);
    setText("summaryDate", date);
    setText("summarySeats", seats);
    setText("summaryFare", "₹" + fare);

    const passengerList =
        document.getElementById("summaryPassengers");

    if (passengerList) {
        passengerList.innerHTML = "";

        passengerDetails.forEach(function (p) {
            const item = document.createElement("p");

            item.textContent =
                p.name + " | Age: " + p.age +
                " | Gender: " + p.gender +
                " | Mobile: " + p.mobile;

            passengerList.appendChild(item);
        });
    }

    summaryContinue.addEventListener("click", function () {
        window.location.href = "payment.html";
    });
}


// ===============================
// 5. PAYMENT PAGE
// ===============================

const confirmBooking =
    document.getElementById("confirmBooking");

if (confirmBooking) {

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("fromCity", localStorage.getItem("busFrom") || "");
    setText("toCity", localStorage.getItem("busTo") || "");
    setText("journeyDate", localStorage.getItem("busDate") || "");
    setText("seatNumbers", localStorage.getItem("busSeats") || "");
    setText("totalAmount", "₹" + (localStorage.getItem("busFare") || "0"));

    const passengers = JSON.parse(
        localStorage.getItem("passengerDetails") || "[]"
    );

    if (passengers.length > 0) {
        setText("passengerName", passengers[0].name);
    }

    confirmBooking.addEventListener("click", function () {

        if (!passengers.length) {
            alert("Passenger details not found!");
            return;
        }

        const selectedPayment = document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

        const paymentMethod = selectedPayment
            ? selectedPayment.value
            : "Demo Payment";

        localStorage.setItem("paymentMethod", paymentMethod);
        localStorage.setItem("bookingStatus", "Confirmed");

        let bookingNumber =
            "BB" + Math.floor(100000 + Math.random() * 900000);

        localStorage.setItem("bookingNumber", bookingNumber);

        alert("Demo payment successful! Booking confirmed.");

        window.location.href = "receipt.html";
    });
}


// ===============================
// 6. RECEIPT PAGE
// ===============================

const receiptFrom =
    document.getElementById("receiptFrom");

if (receiptFrom) {

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    };

    setText("receiptFrom", localStorage.getItem("busFrom") || "");
    setText("receiptTo", localStorage.getItem("busTo") || "");
    setText("receiptDate", localStorage.getItem("busDate") || "");
    setText("receiptSeats", localStorage.getItem("busSeats") || "");
    setText("receiptFare", "₹" + (localStorage.getItem("busFare") || "0"));

    setText(
        "bookingNumber",
        localStorage.getItem("bookingNumber") || "Not Available"
    );

    setText(
        "paymentStatus",
        localStorage.getItem("bookingStatus") || "Pending"
    );

    setText(
        "receiptPaymentMethod",
        localStorage.getItem("paymentMethod") || "Not Selected"
    );

    const passengers = JSON.parse(
        localStorage.getItem("passengerDetails") || "[]"
    );

    if (passengers.length > 0) {
        setText("passengerName", passengers[0].name);
    }

    const receiptPassengers =
        document.getElementById("receiptPassengers");

    if (receiptPassengers) {
        receiptPassengers.innerHTML = "";

        passengers.forEach(function (p) {
            const item = document.createElement("p");

            item.textContent =
                p.name + " | Age: " + p.age +
                " | Gender: " + p.gender +
                " | Mobile: " + p.mobile;

            receiptPassengers.appendChild(item);
        });
    }
}


// ===============================
// 7. CONTACT PAGE
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const message =
            document.getElementById("contactMessage");

        if (message) {
            alert("Thank you! Your message has been submitted.");
            contactForm.reset();
        }
    });
}

// ===============================
// BUS BOOKING WEBSITE - SCRIPT
// ===============================


// 1. HOME PAGE - SEARCH BUS

const searchForm = document.getElementById("searchForm");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const from = document.getElementById("fromCity").value;
        const to = document.getElementById("toCity").value;
        const date = document.getElementById("journeyDate").value;

        if (from === to) {
            alert("Source and destination cannot be same!");
            return;
        }

        localStorage.setItem("busFrom", from);
        localStorage.setItem("busTo", to);
        localStorage.setItem("busDate", date);

        // Clear previous booking details
        localStorage.removeItem("busSeats");
        localStorage.removeItem("selectedSeats");
        localStorage.removeItem("busFare");
        localStorage.removeItem("passengerDetails");
        localStorage.removeItem("bookingNumber");
        localStorage.removeItem("bookingStatus");
        localStorage.removeItem("paymentMethod");

        window.location.href = "booking.html";
    });
}


// ===============================
// 2. BOOKING PAGE - SEAT SELECTION
// ===============================

const seatGrid = document.getElementById("seatGrid");

if (seatGrid) {

    const bookedSeats = [4, 8, 17, 22];
    const selectedSeats = new Set();

    for (let i = 1; i <= 24; i++) {

        const seat = document.createElement("button");

        seat.className = "seat";
        seat.textContent = i;
        seat.type = "button";

        if (bookedSeats.includes(i)) {
            seat.classList.add("booked");
            seat.disabled = true;
        }

        seat.addEventListener("click", function () {

            if (bookedSeats.includes(i)) return;

            if (selectedSeats.has(i)) {
                selectedSeats.delete(i);
                seat.classList.remove("selected");
            } else {
                selectedSeats.add(i);
                seat.classList.add("selected");
            }

            updateSeatDetails();
        });

        seatGrid.appendChild(seat);
    }

    function updateSeatDetails() {

        const seats = Array.from(selectedSeats);

        localStorage.setItem("busSeats", seats.join(","));
        localStorage.setItem("selectedSeats", JSON.stringify(seats));

        const seatCount = document.getElementById("seatCount");
        const totalPrice = document.getElementById("totalPrice");

        if (seatCount) {
            seatCount.textContent = seats.length;
        }

        const fare = seats.length * 500;

        if (totalPrice) {
            totalPrice.textContent = fare;
        }

        localStorage.setItem("busFare", fare);
    }

    const continueBooking =
        document.getElementById("continueBooking");

    if (continueBooking) {

        continueBooking.addEventListener("click", function () {

            if (selectedSeats.size === 0) {
                alert("Please select at least one seat!");
                return;
            }

            window.location.href = "passenger.html";
        });
    }
}


// ===============================
// 3. PASSENGER DETAILS + PAYMENT
// ===============================

const passengerForm = document.getElementById("passengerForm");

if (passengerForm) {

    const passengersWrapper =
        document.getElementById("passengersWrapper");

    const addPassengerBtn =
        document.getElementById("addPassengerBtn");

    // Get selected seats
    let seats = JSON.parse(
        localStorage.getItem("selectedSeats") || "[]"
    );

    // Fallback if selectedSeats is unavailable
    if (!seats.length) {

        const savedSeats =
            localStorage.getItem("busSeats") || "";

        seats = savedSeats
            .split(",")
            .filter(Boolean);
    }

    // Display journey details
    const from = localStorage.getItem("busFrom") || "-";
    const to = localStorage.getItem("busTo") || "-";
    const date = localStorage.getItem("busDate") || "-";
    const fare = Number(localStorage.getItem("busFare") || 0);

    const setText = (id, value) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    };

    setText("combinedFrom", from);
    setText("combinedTo", to);
    setText("combinedDate", date);
    setText("combinedSeats", seats.join(", ") || "Not selected");
    setText("combinedFare", "₹" + fare);


    // Create passenger cards
    function createPassengerCard(number, seat) {

        const box = document.createElement("div");

        box.className = "passenger-box";

        box.innerHTML = `
            <h3>Passenger ${number} - Seat ${seat}</h3>

            <label>Full Name</label>
            <input type="text"
                   class="p-name"
                   placeholder="Enter full name"
                   required>

            <label>Age</label>
            <input type="number"
                   class="p-age"
                   placeholder="Enter age"
                   min="1"
                   max="100"
                   required>

            <label>Gender</label>
            <select class="p-gender" required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
            </select>

            <label>Mobile Number</label>
            <input type="tel"
                   class="p-mobile"
                   placeholder="10 digit mobile number"
                   pattern="[0-9]{10}"
                   maxlength="10"
                   required>
        `;

        passengersWrapper.appendChild(box);
    }


    // Create passenger cards according to selected seats
    if (passengersWrapper) {

        passengersWrapper.innerHTML = "";

        if (seats.length > 0) {

            seats.forEach((seat, index) => {
                createPassengerCard(index + 1, seat);
            });

        } else {

            createPassengerCard(1, "N/A");
        }
    }


    // Add another passenger
    if (addPassengerBtn) {

        addPassengerBtn.addEventListener("click", function () {

            const nextNumber =
                passengersWrapper.children.length + 1;

            createPassengerCard(nextNumber, "Extra");
        });
    }


    // Confirm passenger details and demo payment
    passengerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const boxes =
            document.querySelectorAll(".passenger-box");

        const passengerDetails = [];

        for (let i = 0; i < boxes.length; i++) {

            const name = boxes[i]
                .querySelector(".p-name").value.trim();

            const age = boxes[i]
                .querySelector(".p-age").value;

            const gender = boxes[i]
                .querySelector(".p-gender").value;

            const mobile = boxes[i]
                .querySelector(".p-mobile").value.trim();


            // Validate passenger information
            if (!name || !age || !gender || !mobile) {

                alert("Please fill all passenger details!");
                return;
            }

            if (Number(age) < 1 || Number(age) > 100) {

                alert("Please enter a valid age!");
                return;
            }

            if (!/^[0-9]{10}$/.test(mobile)) {

                alert("Please enter a valid 10 digit mobile number!");
                return;
            }


            passengerDetails.push({

                passengerNo: i + 1,
                name: name,
                age: age,
                gender: gender,
                mobile: mobile

            });
        }


        // Check payment method
        const selectedPayment = document.querySelector(
            'input[name="paymentMethod"]:checked'
        );

        if (!selectedPayment) {

            alert("Please select a payment method!");
            return;
        }


        // Save passenger and payment information
        localStorage.setItem(
            "passengerDetails",
            JSON.stringify(passengerDetails)
        );

        /*localStorage.setItem(
            "paymentMethod",
            selectedPayment.value
        );*/
// Get selected payment method
/*
const selectedPayment = document.querySelector(
    'input[name="paymentMethod"]:checked'
);

const paymentMethod = selectedPayment
    ? selectedPayment.value
    : "Demo Payment";

// Create a new booking record
const newBooking = {
    bookingNumber: "BB" + Math.floor(100000 + Math.random() * 900000),
    from: localStorage.getItem("busFrom") || "",
    to: localStorage.getItem("busTo") || "",
    date: localStorage.getItem("busDate") || "",
    seats: localStorage.getItem("busSeats") || "",
    fare: localStorage.getItem("busFare") || "0",
    passengers: passengerDetails,
    paymentMethod: paymentMethod,
    status: "Confirmed",
    bookingDate: new Date().toLocaleString()
};

// Get old booking history
const bookingHistory = JSON.parse(
    localStorage.getItem("bookingHistory") || "[]"
);

// Add new booking at the beginning
bookingHistory.unshift(newBooking);

// Save all bookings
localStorage.setItem(
    "bookingHistory",
    JSON.stringify(bookingHistory)
);

// Save current booking details for the ticket
localStorage.setItem("bookingNumber", newBooking.bookingNumber);
localStorage.setItem("paymentMethod", paymentMethod);
localStorage.setItem("bookingStatus", "Confirmed");

alert("Booking confirmed successfully!");

window.location.href = "receipt.html";


        // Generate booking number
        const bookingNumber =
            "BB" + Math.floor(100000 + Math.random() * 900000);

        localStorage.setItem("bookingNumber", bookingNumber);

        // Demo booking confirmation
        localStorage.setItem("bookingStatus", "Confirmed");


        alert("Demo booking confirmed successfully!");

        // Go directly to receipt page
        window.location.href = "receipt.html";

    });
}*/


// ===============================
// 4. RECEIPT PAGE
// ===============================
/*
const receiptFrom =
    document.getElementById("receiptFrom");

if (receiptFrom) {

    // Display receipt information
    const setText = (id, value) => {

        const element = document.getElementById(id);

        if (element) {

            // Support both input and normal elements
            if ("value" in element) {
                element.value = value;
            } else {
                element.textContent = value;
            }
        }
    };


    setText(
        "receiptFrom",
        localStorage.getItem("busFrom") || ""
    );

    setText(
        "receiptTo",
        localStorage.getItem("busTo") || ""
    );

    setText(
        "receiptDate",
        localStorage.getItem("busDate") || ""
    );

    setText(
        "receiptSeats",
        localStorage.getItem("busSeats") || ""
    );

    setText(
        "receiptFare",
        "₹" + (localStorage.getItem("busFare") || "0")
    );

    setText(
        "bookingNumber",
        localStorage.getItem("bookingNumber") || "Not Available"
    );

    setText(
        "paymentStatus",
        localStorage.getItem("bookingStatus") || "Pending"
    );

    setText(
        "receiptPaymentMethod",
        localStorage.getItem("paymentMethod") || "Not Selected"
    );


    // Get passenger details
    const passengers = JSON.parse(
        localStorage.getItem("passengerDetails") || "[]"
    );


    // Display first passenger name
    if (passengers.length > 0) {

        setText("passengerName", passengers[0].name);
    }
*/

    // Display all passenger details
    /*const receiptPassengers =
        document.getElementById("receiptPassengers");

    if (receiptPassengers) {

        receiptPassengers.innerHTML = "";

        passengers.forEach(function (p) {

            const item = document.createElement("p");

            item.textContent =
                p.name +
                " | Age: " + p.age +
                " | Gender: " + p.gender +
                " | Mobile: " + p.mobile;

            receiptPassengers.appendChild(item);
        });
    }*/
// ==================================
// DISPLAY ALL BOOKING HISTORY
// ==================================
/*
const bookingHistoryList =
    document.getElementById("bookingHistoryList");

if (bookingHistoryList) {

    const bookingHistory = JSON.parse(
        localStorage.getItem("bookingHistory") || "[]"
    );

    bookingHistoryList.innerHTML = "";

    if (bookingHistory.length === 0) {
        bookingHistoryList.textContent =
            "No booking history available yet.";
    } else {

        bookingHistory.forEach(function (booking) {

            const card = document.createElement("div");
            card.className = "history-card";

            const heading = document.createElement("h3");
            heading.textContent =
                "Booking No: " + booking.bookingNumber;

            card.appendChild(heading);

            const details = [
                "From: " + booking.from,
                "To: " + booking.to,
                "Journey Date: " + booking.date,
                "Seats: " + booking.seats,
                "Total Fare: ₹" + booking.fare,
                "Payment: " + booking.paymentMethod,
                "Status: " + booking.status,
                "Booking Date: " + booking.bookingDate
            ];

            details.forEach(function (detail) {
                const p = document.createElement("p");
                p.textContent = detail;
                card.appendChild(p);
            });

            if (booking.passengers) {
                booking.passengers.forEach(function (passenger) {
                    const p = document.createElement("p");

                    p.textContent =
                        "Passenger: " + passenger.name +
                        " | Age: " + passenger.age +
                        " | Gender: " + passenger.gender;

                    card.appendChild(p);
                });
            }

            bookingHistoryList.appendChild(card);
        });
    }
}
}
*/

// ===============================
// 5. CONTACT PAGE
// ===============================
/*
const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const message =
            document.getElementById("contactMessage");

        if (message) {

            alert("Thank you! Your message has been submitted.");

            contactForm.reset();
        }
    });
}
*/
// ==========================================
// BUS BOOKING WEBSITE - COMPLETE SCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. HOME PAGE - SEARCH BUS
    // ======================================

    const searchForm = document.getElementById("searchForm");

    if (searchForm) {
        searchForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const from = document.getElementById("fromCity").value.trim();
            const to = document.getElementById("toCity").value.trim();
            const date = document.getElementById("journeyDate").value;

            if (!from || !to || !date) {
                alert("Please enter all journey details!");
                return;
            }

            if (from.toLowerCase() === to.toLowerCase()) {
                alert("Source and destination cannot be same!");
                return;
            }

            // Save new journey details
            localStorage.setItem("busFrom", from);
            localStorage.setItem("busTo", to);
            localStorage.setItem("busDate", date);

            // Clear only the previous current booking details
            // Do not clear bookingHistory!
            localStorage.removeItem("busSeats");
            localStorage.removeItem("selectedSeats");
            localStorage.removeItem("busFare");
            localStorage.removeItem("passengerDetails");
            localStorage.removeItem("bookingNumber");
            localStorage.removeItem("bookingStatus");
            localStorage.removeItem("paymentMethod");

            window.location.href = "booking.html";
        });
    }


    // ======================================
    // 2. BOOKING PAGE - SEAT SELECTION
    // ======================================

    const seatGrid = document.getElementById("seatGrid");

    if (seatGrid) {

        const bookedSeats = [4, 8, 17, 22];
        const selectedSeats = new Set();

        seatGrid.innerHTML = "";

        for (let i = 1; i <= 24; i++) {

            const seat = document.createElement("button");

            seat.className = "seat";
            seat.textContent = i;
            seat.type = "button";

            if (bookedSeats.includes(i)) {
                seat.classList.add("booked");
                seat.disabled = true;
            }

            seat.addEventListener("click", function () {

                if (bookedSeats.includes(i)) return;

                if (selectedSeats.has(i)) {
                    selectedSeats.delete(i);
                    seat.classList.remove("selected");
                } else {
                    selectedSeats.add(i);
                    seat.classList.add("selected");
                }

                updateSeatDetails();
            });

            seatGrid.appendChild(seat);
        }

        function updateSeatDetails() {

            const seats = Array.from(selectedSeats);

            localStorage.setItem("busSeats", seats.join(","));
            localStorage.setItem("selectedSeats", JSON.stringify(seats));

            const seatCount = document.getElementById("seatCount");
            const totalPrice = document.getElementById("totalPrice");

            if (seatCount) {
                seatCount.textContent = seats.length;
            }

            const fare = seats.length * 500;

            if (totalPrice) {
                totalPrice.textContent = fare;
            }

            localStorage.setItem("busFare", fare);
        }

        const continueBooking =
            document.getElementById("continueBooking");

        if (continueBooking) {

            continueBooking.addEventListener("click", function () {

                if (selectedSeats.size === 0) {
                    alert("Please select at least one seat!");
                    return;
                }

                window.location.href = "passenger.html";
            });
        }
    }


    // ======================================
    // 3. PASSENGER DETAILS + DEMO PAYMENT
    // ======================================

    const passengerForm =
        document.getElementById("passengerForm");

    if (passengerForm) {

        const passengersWrapper =
            document.getElementById("passengersWrapper");

        const addPassengerBtn =
            document.getElementById("addPassengerBtn");

        // Get selected seats
        let seats = JSON.parse(
            localStorage.getItem("selectedSeats") || "[]"
        );

        // Fallback if selectedSeats is unavailable
        if (!seats.length) {

            const savedSeats =
                localStorage.getItem("busSeats") || "";

            seats = savedSeats
                .split(",")
                .filter(Boolean);
        }

        // Get journey details
        const from = localStorage.getItem("busFrom") || "-";
        const to = localStorage.getItem("busTo") || "-";
        const date = localStorage.getItem("busDate") || "-";
        const fare = Number(localStorage.getItem("busFare") || 0);

        // Display journey details
        function setText(id, value) {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = value;
            }
        }

        setText("combinedFrom", from);
        setText("combinedTo", to);
        setText("combinedDate", date);
        setText("combinedSeats", seats.join(", ") || "Not selected");
        setText("combinedFare", "₹" + fare);


        // Create passenger cards
        function createPassengerCard(number, seat) {

            const box = document.createElement("div");

            box.className = "passenger-box";

            box.innerHTML = `
                <h3>Passenger ${number} - Seat ${seat}</h3>

                <label>Full Name</label>
                <input type="text"
                       class="p-name"
                       placeholder="Enter full name"
                       required>

                <label>Age</label>
                <input type="number"
                       class="p-age"
                       placeholder="Enter age"
                       min="1"
                       max="100"
                       required>

                <label>Gender</label>
                <select class="p-gender" required>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <label>Mobile Number</label>
                <input type="tel"
                       class="p-mobile"
                       placeholder="10 digit mobile number"
                       pattern="[0-9]{10}"
                       maxlength="10"
                       required>
            `;

            passengersWrapper.appendChild(box);
        }


        // Create passenger cards according to selected seats
        if (passengersWrapper) {

            passengersWrapper.innerHTML = "";

            if (seats.length > 0) {

                seats.forEach(function (seat, index) {
                    createPassengerCard(index + 1, seat);
                });

            } else {
                createPassengerCard(1, "N/A");
            }
        }


        // Add another passenger
        if (addPassengerBtn && passengersWrapper) {

            addPassengerBtn.addEventListener("click", function () {

                const nextNumber =
                    passengersWrapper.children.length + 1;

                createPassengerCard(nextNumber, "Extra");
            });
        }


        // Confirm passenger details and demo payment
        passengerForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const boxes =
                passengersWrapper.querySelectorAll(".passenger-box");

            const passengerDetails = [];

            // Validate passenger details
            for (let i = 0; i < boxes.length; i++) {

                const name = boxes[i]
                    .querySelector(".p-name").value.trim();

                const age = boxes[i]
                    .querySelector(".p-age").value;

                const gender = boxes[i]
                    .querySelector(".p-gender").value;

                const mobile = boxes[i]
                    .querySelector(".p-mobile").value.trim();

                if (!name || !age || !gender || !mobile) {
                    alert("Please fill all passenger details!");
                    return;
                }

                if (Number(age) < 1 || Number(age) > 100) {
                    alert("Please enter a valid age!");
                    return;
                }

                if (!/^[0-9]{10}$/.test(mobile)) {
                    alert("Please enter a valid 10 digit mobile number!");
                    return;
                }

                passengerDetails.push({
                    passengerNo: i + 1,
                    name: name,
                    age: age,
                    gender: gender,
                    mobile: mobile
                });
            }


            // Check payment method
            const selectedPayment = document.querySelector(
                'input[name="paymentMethod"]:checked'
            );

            if (!selectedPayment) {
                alert("Please select a payment method!");
                return;
            }

            const paymentMethod = selectedPayment.value;


            // Save passenger details
            localStorage.setItem(
                "passengerDetails",
                JSON.stringify(passengerDetails)
            );


            // Create a new booking record
            const newBooking = {

                bookingNumber:
                    "BB" + Math.floor(100000 + Math.random() * 900000),

                from: localStorage.getItem("busFrom") || "",
                to: localStorage.getItem("busTo") || "",
                date: localStorage.getItem("busDate") || "",
                seats: localStorage.getItem("busSeats") || "",
                fare: localStorage.getItem("busFare") || "0",

                passengers: passengerDetails,

                paymentMethod: paymentMethod,
                status: "Confirmed",
                bookingDate: new Date().toLocaleString()
            };


            // Get previous booking history
            const bookingHistory = JSON.parse(
                localStorage.getItem("bookingHistory") || "[]"
            );


            // Add latest booking at the beginning
            bookingHistory.unshift(newBooking);


            // Save all bookings
            localStorage.setItem(
                "bookingHistory",
                JSON.stringify(bookingHistory)
            );


            // Save current booking information
            localStorage.setItem(
                "bookingNumber",
                newBooking.bookingNumber
            );

            localStorage.setItem("paymentMethod", paymentMethod);
            localStorage.setItem("bookingStatus", "Confirmed");


            alert("Booking confirmed successfully!");

            // Go directly to receipt page
            window.location.href = "receipt.html";
        });
    }


    // ======================================
    // 4. RECEIPT PAGE - CURRENT BOOKING
    // ======================================

    const receiptFrom =
        document.getElementById("receiptFrom");

    if (receiptFrom) {

        // Display receipt information
        function setReceiptText(id, value) {

            const element = document.getElementById(id);

            if (element) {

                // Support input fields and normal elements
                if ("value" in element) {
                    element.value = value;
                } else {
                    element.textContent = value;
                }
            }
        }

        setReceiptText(
            "receiptFrom",
            localStorage.getItem("busFrom") || ""
        );

        setReceiptText(
            "receiptTo",
            localStorage.getItem("busTo") || ""
        );

        setReceiptText(
            "receiptDate",
            localStorage.getItem("busDate") || ""
        );

        setReceiptText(
            "receiptSeats",
            localStorage.getItem("busSeats") || ""
        );

        setReceiptText(
            "receiptFare",
            "₹" + (localStorage.getItem("busFare") || "0")
        );

        setReceiptText(
            "bookingNumber",
            localStorage.getItem("bookingNumber") || "Not Available"
        );

        setReceiptText(
            "paymentStatus",
            localStorage.getItem("bookingStatus") || "Pending"
        );

        setReceiptText(
            "receiptPaymentMethod",
            localStorage.getItem("paymentMethod") || "Not Selected"
        );


        // Display first passenger name
        const passengers = JSON.parse(
            localStorage.getItem("passengerDetails") || "[]"
        );

        if (passengers.length > 0) {
            setReceiptText("passengerName", passengers[0].name);
        }


        // ==================================
        // DISPLAY ALL BOOKING HISTORY
        // ==================================

        const bookingHistoryList =
            document.getElementById("bookingHistoryList");

        if (bookingHistoryList) {

            const bookingHistory = JSON.parse(
                localStorage.getItem("bookingHistory") || "[]"
            );

            bookingHistoryList.innerHTML = "";

            if (bookingHistory.length === 0) {

                bookingHistoryList.textContent =
                    "No booking history available yet.";

            } else {

                bookingHistory.forEach(function (booking) {

                    const card = document.createElement("div");
                    card.className = "history-card";

                    const heading = document.createElement("h3");

                    heading.textContent =
                        "Booking No: " + booking.bookingNumber;

                    card.appendChild(heading);


                    // Booking details
                    const details = [
                        "From: " + booking.from,
                        "To: " + booking.to,
                        "Journey Date: " + booking.date,
                        "Seats: " + booking.seats,
                        "Total Fare: ₹" + booking.fare,
                        "Payment: " + booking.paymentMethod,
                        "Status: " + booking.status,
                        "Booking Date: " + booking.bookingDate
                    ];

                    details.forEach(function (detail) {

                        const p = document.createElement("p");

                        p.textContent = detail;

                        card.appendChild(p);
                    });


                    // Passenger details
                    if (booking.passengers) {

                        booking.passengers.forEach(function (passenger) {

                            const p = document.createElement("p");

                            p.textContent =
                                "Passenger: " + passenger.name +
                                " | Age: " + passenger.age +
                                " | Gender: " + passenger.gender;

                            card.appendChild(p);
                        });
                    }

                    bookingHistoryList.appendChild(card);
                });
            }
        }
    }


    // ======================================
    // 5. CONTACT PAGE
    // ======================================

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const message =
                document.getElementById("contactMessage");

            if (message) {

                alert("Thank you! Your message has been submitted.");

                contactForm.reset();
            }
        });
    }

});