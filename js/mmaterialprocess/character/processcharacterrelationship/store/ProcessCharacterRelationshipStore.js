/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.define("CGP.mmaterialprocess.character.processcharacterrelationship.store.ProcessCharacterRelationshipStore", {
    extend: 'Ext.data.Store',
    requires: ['CGP.mmaterialprocess.character.processcharacterrelationship.model.ProcessCharacterRelationshipModel'],
    model: 'CGP.mmaterialprocess.character.processcharacterrelationship.model.ProcessCharacterRelationshipModel',
    sorters : [{
        property : 'modifiedDate',
        direction : 'DESC'
    }],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processCharacterRelationships',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    autoLoad: true
});
