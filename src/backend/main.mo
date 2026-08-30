import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Expose "mo:caffeineai-oql/Expose";
import List "mo:core/List";
import Types "types/contact-newsletter";
import ContactNewsletterApi "mixins/contact-newsletter-api";
import ListEntity "mo:caffeineai-oql/ListEntity";
import Entity "mo:caffeineai-oql/Entity";
import RecordValue "mo:caffeineai-oql/RecordValue";
import NatValue "mo:caffeineai-oql/NatValue";
import TextValue "mo:caffeineai-oql/TextValue";
import IntValue "mo:caffeineai-oql/IntValue";
import ContactCategoryValue "types/ContactCategoryValue";
import ApiDocMixin "mixins/api-doc";

actor {
  transient let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState, null);

  let contacts : List.List<Types.Contact>;
  let nextContactId : { var next : Nat };
  let subscribers : List.List<Types.Subscriber>;
  let nextSubscriberId : { var next : Nat };

  include ContactNewsletterApi(contacts, nextContactId, subscribers, nextSubscriberId);

  include ApiDocMixin();

  include Expose({
    entities = [
      contacts.toEntity("contact", "Contact", "id")
        .sample({ id = 0; category = #General; name = ""; email = ""; message = ""; createdAt = 0 })
        .controllerOnly()
        .build(),
      subscribers.toEntity("subscriber", "Subscriber", "id")
        .sample({ id = 0; email = ""; createdAt = 0 })
        .controllerOnly()
        .build(),
    ];
  });
};
