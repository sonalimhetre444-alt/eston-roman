module {
  public type ContactCategory = {
    #Distributor;
    #Retail;
    #Media;
    #General;
  };

  public type Contact = {
    id : Nat;
    category : ContactCategory;
    name : Text;
    email : Text;
    message : Text;
    createdAt : Int;
  };

  public type Subscriber = {
    id : Nat;
    email : Text;
    createdAt : Int;
  };
};
