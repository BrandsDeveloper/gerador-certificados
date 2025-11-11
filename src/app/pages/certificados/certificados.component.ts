import { Component, OnInit } from '@angular/core';
import { ItemCertificadoComponent } from "../../_components/item-certificado/item-certificado.component";
import { SecondaryButtonComponent } from '../../_components/secondary-button/secondary-button.component';
import { RouterLink } from "@angular/router";
import { CertificadoService } from '../../_services/certificado.service';
import { Certificado } from '../../interface/certificado';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certificados',
  imports: [ItemCertificadoComponent, SecondaryButtonComponent, RouterLink, CommonModule],
  templateUrl: './certificados.component.html',
  styleUrl: './certificados.component.css'
})
export class CertificadosComponent implements OnInit{

  certificados: Certificado[] = [];

  constructor(private certificadoService: CertificadoService ){}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados;
  }

}
