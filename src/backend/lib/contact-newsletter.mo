import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/contact-newsletter";

module {
  public func submitContact(
    contacts : List.List<Types.Contact>,
    nextId : { var next : Nat },
    category : Types.ContactCategory,
    name : Text,
    email : Text,
    message : Text,
  ) : Types.Contact {
    let contact = {
      id = nextId.next;
      category;
      name;
      email;
      message;
      createdAt = Time.now();
    };
    nextId.next += 1;
    contacts.add(contact);
    contact
  };

  public func subscribe(
    subscribers : List.List<Types.Subscriber>,
    nextId : { var next : Nat },
    email : Text,
  ) : Types.Subscriber {
    let subscriber = {
      id = nextId.next;
      email;
      createdAt = Time.now();
    };
    nextId.next += 1;
    subscribers.add(subscriber);
    subscriber
  };
};
