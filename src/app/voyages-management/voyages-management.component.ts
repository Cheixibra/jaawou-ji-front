import { Component } from '@angular/core';

@Component({
  selector: 'app-voyages-management',
  templateUrl: './voyages-management.component.html',
  styleUrls: ['./voyages-management.component.css']
})
export class VoyagesManagementComponent {
  searchQuery: string = '';
  voyages = [
    {
      logo: 'https://cdn.worldvectorlogo.com/logos/japan-airlines-3.svg',
      compagnie: 'Air Japon',
      type: '1 escale via Casablanca (CMN)',
      duree: '20h 30min',
      aeroportDepart: 'Dakar (DSS)',
      aeroportArrivee: 'Tokyo (NRT)',
      depart: '09:00',
      arrivee: '10:30 (+1 jour)',
      prix: 365000
    },

    {
      logo: 'data:image/jpeg;base64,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',
      compagnie: 'Air Sénégal',
      type: 'Non-stop',
      duree: '3h 20min',
      aeroportDepart: 'Dakar (DSS)',
      aeroportArrivee: 'Casablanca (CMN)',
      depart: '09:30',
      arrivee: '13:50',
      prix: 365000
    },
    {
      logo: 'data:image/png;base64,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',
      compagnie: 'Air France',
      type: 'Non-stop',
      duree: '4h 15min',
      aeroportDepart: 'Dakar (DSS)',
      aeroportArrivee: 'Paris (CDG)',
      depart: '10:00',
      arrivee: '14:15',
      prix: 500000
    },
    {
      logo: 'data:image/png;base64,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',
      compagnie: 'Turkish Airlines',
      type: '1 escale',
      duree: '9h 30min', // Durée approximative avec une escale
      aeroportDepart: 'Dakar (DSS)',
      aeroportArrivee: 'Ankara (ESB)',
      depart: '10:00',
      arrivee: '20:30',
      prix: 650000 // Exemple de tarif approximatif
    },
    {
      logo: 'https://cdn.worldvectorlogo.com/logos/emirates-airlines.svg',
      compagnie: 'Emirates Airlines',
      type: 'Non-stop',
      duree: '8h 15min',
      aeroportDepart: 'Dakar (DSS)',
      aeroportArrivee: 'Dubai (DXB)',
      depart: '10:00',
      arrivee: '18:15',
      prix: 500000
    }
  ];
  filteredVoyages = [...this.voyages];
  selectedVoyage: any = {
    logo: 'https://example.com/air-senegal-logo.png',
    compagnie: 'Air Sénégal',
    type: 'Non-stop',
    duree: '3h 20min',
    depart: '09:30',
    aeroportDepart: 'Dakar (DSS)',
    arrivee: '13:50',
    aeroportArrivee: 'Casablanca (CMN)',
    prix: 365000,
    services: 'Wi-Fi à bord, Divertissement, Siège ergonomique',
    bagage: '1 bagage cabine (10kg) et 1 bagage en soute (23kg)',
    classe: 'Classe Économique',
    repas: 'Repas chaud inclus',
    description: 'Profitez d’un vol direct confortable avec Air Sénégal. Sièges spacieux et services premium pour votre voyage.'
  };


  onSearch() {
    this.filteredVoyages = this.voyages.filter(
      (voyage) =>
        voyage.aeroportDepart.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        voyage.aeroportArrivee.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        voyage.compagnie.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  onSelectVoyage(voyage: any) {
    alert(`Vous avez sélectionné un vol avec ${voyage.compagnie}`);
  }

  onViewDetails(voyage: any) {
    this.selectedVoyage = {
      ...voyage,
      services: 'Wi-Fi à bord, Divertissement, Siège ergonomique',
      bagage: '1 bagage cabine (10kg) et 1 bagage en soute (23kg)',
      classe: 'Classe Économique',
      repas: 'Repas chaud inclus',
      description: 'Profitez d’un vol direct confortable avec Air Sénégal. Sièges spacieux et services premium pour votre voyage.'
    };
  }


  onBack() {
    this.selectedVoyage = null;
  }
}
