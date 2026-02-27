/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */

Ext.define("CGP.mmaterialprocess.character.processcharacterrelationship.model.ProcessCharacterRelationshipModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'techCharacters',
            type: 'array',
        },
        {
            name: 'workingUnitDescriptions',
            type: 'array'
        },
        {
            name: 'processInfoDescriptions',
            type: 'array'
        },
        {
            name: 'description',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue: 'com.qpp.qris.eds.domain.process.character.v2.ProcessCharacterRelationship'
        },
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/processCharacterRelationships',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});