import { Service, inject } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Bot } from "../models/bot"

@Service()
export class Comandos {
    private readonly http = inject(HttpClient)
    
}
