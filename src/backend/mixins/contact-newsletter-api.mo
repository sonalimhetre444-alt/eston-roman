import List "mo:core/List";
import Types "../types/contact-newsletter";
import ContactNewsletterLib "../lib/contact-newsletter";

mixin (
  contacts : List.List<Types.Contact>,
  nextContactId : { var next : Nat },
  subscribers : List.List<Types.Subscriber>,
  nextSubscriberId : { var next : Nat },
) {
  public shared func submitInquiry(
    category : Types.ContactCategory,
    name : Text,
    email : Text,
    message : Text,
  ) : async Types.Contact {
    ContactNewsletterLib.submitContact(contacts, nextContactId, category, name, email, message);
  };

  public shared func subscribeNewsletter(email : Text) : async Types.Subscriber {
    ContactNewsletterLib.subscribe(subscribers, nextSubscriberId, email);
  };
};
