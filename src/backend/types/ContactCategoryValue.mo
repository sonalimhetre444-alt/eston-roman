import OQL "mo:caffeineai-oql";
import Types "contact-newsletter";

module {
  public func _toRow(self : Types.ContactCategory) : OQL.Value =
    #text(
      switch self {
        case (#Distributor) "Distributor";
        case (#Retail) "Retail";
        case (#Media) "Media";
        case (#General) "General";
      }
    );
};
