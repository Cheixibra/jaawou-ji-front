import { Component, OnInit } from '@angular/core';
import { VoyageService } from 'src/app/services/voyage.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-voyages',
  templateUrl: './voyages.component.html',
  styleUrls: ['./voyages.component.css']
})
export class VoyagesComponent implements OnInit {
  voyages: any[] = [];
  errorMessage: string = '';
  editForm: FormGroup;
  searchForm: FormGroup;
  isEditing: boolean = false;
  isLoading: boolean = false; // Nouveau champ pour l'indicateur de chargement
  //currentVoyageId: number | null = null;
  selectedVoyage: any | null = null; // Ajout de la variable selectedVoyage
  isTableView = true; // Vue par défaut : tableau

  constructor(
    private voyageService: VoyageService,
    private fb: FormBuilder
  ) {
    // Formulaire pour l'édition d'un voyage
    this.editForm = this.fb.group({
      partenaire_id: ['', Validators.required],
      destination: ['', [Validators.required, Validators.maxLength(255)]],
      date_depart: ['', Validators.required],
      prix: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]],
      disponibilite: ['', Validators.required]
    });

    // Formulaire pour la recherche des voyages
    this.searchForm = this.fb.group({
      destination: [''],
      date_depart: [''],
      prix_min: [''],
      prix_max: ['']
    });
  }

  ngOnInit(): void {
    this.loadVoyages();
  }

  loadVoyages(): void {
    this.isLoading = true;
    this.voyageService.getVoyages().subscribe({
      next: (data) => {
        this.voyages = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Une erreur s\'est produite lors du chargement des voyages.';
        this.isLoading = false;
        console.error(error);
      }
    });
  }

  // Début de l'édition du voyage
  onEdit(voyage: any): void {
    this.isEditing = true;
    this.selectedVoyage = voyage; // Assignation du voyage sélectionné à selectedVoyage

    // Remplir le formulaire d'édition avec les données du voyage sélectionné
    this.editForm.patchValue({
      partenaire_id: voyage.partenaire_id,
      destination: voyage.destination,
      date_depart: voyage.date_depart,
      prix: voyage.prix,
      disponibilite: voyage.disponibilite
    });
  }

  // Annuler l'édition
  cancelEdit(): void {
    this.isEditing = false;
    this.selectedVoyage = null; // Réinitialiser selectedVoyage
    this.editForm.reset();
  }

  // Sauvegarder les modifications
  onUpdate(): void {
    if (this.editForm.invalid) {
      return;
    }

    if (this.selectedVoyage) {
      this.voyageService.updateVoyage(this.selectedVoyage.id, this.editForm.value).subscribe({
        next: (updatedVoyage) => {
          this.voyages = this.voyages.map(v =>
            v.id === this.selectedVoyage.id ? updatedVoyage : v
          );
          this.cancelEdit();
          alert('Voyage mis à jour avec succès.');
        },
        error: (error) => {
          this.errorMessage = 'Erreur lors de la mise à jour du voyage.';
          console.error(error);
        }
      });
    }
  }

  // Recherche des voyages
  onSearch(): void {
    this.isLoading = true;
    const params = this.searchForm.value;
    this.voyageService.searchVoyages(params).subscribe({
      next: (data) => {
        this.voyages = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Aucun voyage trouvé pour les critères de recherche.';
        this.isLoading = false;
        console.error(error);
      }
    });
  }
  resetFilters(): void {
    this.searchForm.reset();
    this.loadVoyages();
  }
  // Basculer entre vue Table et Cartes
  toggleView(): void {
    this.isTableView = !this.isTableView;
  }

  // Suivre les modifications avec trackBy
  trackById(index: number, voyage: any): number {
    return voyage.id;
  }

  // Supprimer un voyage
  deleteVoyage(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce voyage ?')) {
      this.voyageService.deleteVoyage(id).subscribe({
        next: () => {
          this.voyages = this.voyages.filter(v => v.id !== id);
          alert('Voyage supprimé avec succès.');
        },
        error: (error) => {
          this.errorMessage = 'Une erreur s\'est produite lors de la suppression du voyage.';
          console.error(error);
        }
      });
    }
  }
}
