import List "mo:core/List";

module {
  type ContactCategory = {
    #Distributor;
    #Retail;
    #Media;
    #General;
  };

  type Contact = {
    id : Nat;
    category : ContactCategory;
    name : Text;
    email : Text;
    message : Text;
    createdAt : Int;
  };

  type Subscriber = {
    id : Nat;
    email : Text;
    createdAt : Int;
  };

  type OldActor = {};

  type NewActor = {
    contacts : List.List<Contact>;
    nextContactId : { var next : Nat };
    subscribers : List.List<Subscriber>;
    nextSubscriberId : { var next : Nat };
  };

  public func migration(_old : OldActor) : NewActor {
    {
      contacts = List.empty();
      nextContactId = { var next = 0 };
      subscribers = List.empty();
      nextSubscriberId = { var next = 0 };
    };
  };
};
