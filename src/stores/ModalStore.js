// stores/modalStore.js
import { makeAutoObservable } from 'mobx';

class ModalStore {
    isModalOpen = false;
    currentProduct = {}

    constructor() {
        makeAutoObservable(this);
    }

    openModal = (data) => {
        this.isModalOpen = true;
        this.currentProduct = data
    }

    closeModal = () => {
        this.isModalOpen = false;
        this.currentProduct = {}
    }
}

export const modalStore = new ModalStore();