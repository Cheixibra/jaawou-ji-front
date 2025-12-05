import { Component, OnInit } from '@angular/core';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.component.html',
  standalone: true,
  imports: [
    FormsModule
  ],
  styleUrls: ['./reservations.component.css']
})
export class ReservationsComponent implements OnInit {
  reservation: {
    date_reservation: string;
    time: string;
    name: string;
    email: string;
    phone: string;
  };

  minDate: string;
  availableTimes: string[];

  constructor() {
    // Initialize reservation object
    this.reservation = {
      date_reservation: '',
      time: '',
      name: '',
      email: '',
      phone: ''
    };

    // Set the minimum date for the date picker
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];

    // Define available time slots
    this.availableTimes = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM'];
  }

  ngOnInit(): void {}

  /**
   * Submit reservation data.
   */
  submitReservation(): void {
    if (this.validateReservation()) {
      console.log('Reservation submitted:', this.reservation);

      // Here you can call a service to send data to the server
      // Example:
      // this.reservationService.createReservation(this.reservation).subscribe(response => {
      //   console.log('Reservation successful:', response);
      // });

      alert('Reservation confirmed! Thank you.');
    } else {
      alert('Please fill out all required fields.');
    }
  }

  /**
   * Validate reservation form data.
   * @returns boolean
   */
  validateReservation(): boolean {
    const { date_reservation, time, name, email, phone } = this.reservation;
    return date_reservation !== '' && time !== '' && name !== '' && email !== '' && phone !== '';
  }
}
