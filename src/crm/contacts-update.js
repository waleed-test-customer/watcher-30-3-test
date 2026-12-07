// crm.contacts.update: turns an SDK call's contact into the CRM's update body.
// The owner is sent as its id. A contact with no owner leaves the owner out,
// so the update doesn't touch the CRM's current owner.
export const toUpdateBody = (contact) => ({
  id: contact.id,
  properties: {
    email: contact.email,
    firstname: contact.firstName,
    lastname: contact.lastName,
    ...(contact.owner?.id != null && { hubspot_owner_id: contact.owner.id }),
  },
});
