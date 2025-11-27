public with sharing class campaignAccountMap {

    public class AccountMapMarker {
        @AuraEnabled public Id id;
        @AuraEnabled public String name;
        @AuraEnabled public Double latitude;
        @AuraEnabled public Double longitude;
        @AuraEnabled public String street;
        @AuraEnabled public String city;
        @AuraEnabled public String state;
        @AuraEnabled public String postalCode;
        @AuraEnabled public String country;
        @AuraEnabled public String url;
    }

    @AuraEnabled(cacheable=true)
    public static List<AccountMapMarker> getAccountsForCampaign(Id campaignId) {
        if (campaignId == null) {
            return new List<AccountMapMarker>();
        }

        // Query Accounts directly using your custom lookup field
        List<Account> accounts = [
            SELECT Id, Name,
                   ShippingStreet, ShippingCity, ShippingState,
                   ShippingPostalCode, ShippingCountry,
                   ShippingLatitude, ShippingLongitude,
                   Campaign__c
            FROM Account
            WHERE Campaign__c = :campaignId
              AND ShippingLatitude != null
              AND ShippingLongitude != null
        ];

        List<AccountMapMarker> markers = new List<AccountMapMarker>();

        for (Account a : accounts) {
            AccountMapMarker marker = new AccountMapMarker();
            marker.id = a.Id;
            marker.name = a.Name;
            marker.latitude = a.ShippingLatitude;
            marker.longitude = a.ShippingLongitude;
            marker.street = a.ShippingStreet;
            marker.city = a.ShippingCity;
            marker.state = a.ShippingState;
            marker.postalCode = a.ShippingPostalCode;
            marker.country = a.ShippingCountry;
            marker.url = '/' + a.Id;
            markers.add(marker);
        }

        return markers;
    }
}
