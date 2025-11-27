import { LightningElement, api, track } from 'lwc';
import getAccountsForCampaign from '@salesforce/apex/campaignAccountMap.getAccountsForCampaign';

export default class CampaignAccountMap extends LightningElement {
    @api recordId; // campaign record page
    @api campaignId; // optional: pass manually

    @track markers = [];
    @track mapZoomLevel = 2;
    @track isLoading = false;
    @track error;

    connectedCallback() {
        const idToUse = this.recordId || this.campaignId;
        if (idToUse) this.loadForCampaign(idToUse);
    }

    @api
    refreshForCampaign(campaignId) {
        this.loadForCampaign(campaignId);
    }

    loadForCampaign(campaignId) {
        if (!campaignId) return;
        this.isLoading = true;
        this.error = undefined;

        getAccountsForCampaign({ campaignId })
            .then(result => {
                if (!result || !result.length) {
                    this.markers = [];
                    this.isLoading = false;
                    return;
                }

                this.markers = result.map(a => {
                    const addressParts = [a.street, a.city, a.state, a.postalCode, a.country].filter(Boolean).join(', ');
                    return {
                        location: {
                            Latitude: a.latitude,
                            Longitude: a.longitude
                        },
                        title: a.name,
                        description: addressParts,
                        icon: 'standard:account',
                        value: a.id
                    };
                });

                this.mapZoomLevel = this.markers.length === 1 ? 14 : this.markers.length < 10 ? 8 : 3;
                this.isLoading = false;
            })
            .catch(err => {
                this.error = err;
                this.isLoading = false;
                this.markers = [];
            });
    }

    handleMarkerSelect(event) {
        const accountId = event.detail.selectedMarkerValue;
        // Navigation to Account record can be implemented here if desired
        // this[NavigationMixin.Navigate]({ type: 'standard__recordPage', attributes: { recordId: accountId, objectApiName: 'Account', actionName: 'view' } });
    }
}
