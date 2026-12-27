import { Component, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';
@Component({selector:'app-contactus',standalone:true,imports:[CommonModule],templateUrl:'./contactus.component.html',styleUrls:['./contactus.component.scss']})
export class ContactusComponent{constructor(@Optional() public dialogRef: MatDialogRef<ContactusComponent>){} closeDialog(){this.dialogRef?.close();}}
