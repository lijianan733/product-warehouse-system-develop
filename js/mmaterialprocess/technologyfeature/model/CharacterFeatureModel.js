/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.technologyfeature.model.CharacterFeatureModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {
            name: 'description',
            type: 'string'
        },
        {
            name: '_id',
            type: 'string'
        },
        //LiteralTechCharacter
        {
            name: 'codeOrId',
            type: 'string'
        },
        {
            name: 'codeScope',
            type: 'object'
        },
        //LiteralTechTypeCharacter
        {
            name: 'scope',
            type: 'object'
        },
        //TechRtObjectCharacter
        {
            name: 'rtObjectCharacters',
            type: 'object'
        },
        {
            //clazz: "com.qpp.qris.eds.domain.dbom.characters.TechRtObjectCharacter"
            //clazz: "com.qpp.qris.eds.domain.dbom.characters.LiteralTechTypeCharacter"
            //clazz: "com.qpp.qris.eds.domain.dbom.characters.LiteralTechCharacter"
            name: 'clazz',
            type: 'string',
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/techCharacters',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
