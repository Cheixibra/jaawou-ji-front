import { Component, OnInit } from '@angular/core';
import { FormsModule } from "@angular/forms";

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
    departureTime: string;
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
      departureTime: '',
      name: '',
      email: '',
      phone: ''
    };

    // Set the minimum date for the date picker
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];

    // Define available time slots
    this.availableTimes = [
      '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
      '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
      '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
      '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
    ];
  }

  ngOnInit(): void { }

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
    const { date_reservation, departureTime, name, email, phone } = this.reservation;
    return date_reservation !== '' && departureTime !== '' && name !== '' && email !== '' && phone !== '';
  }
}



