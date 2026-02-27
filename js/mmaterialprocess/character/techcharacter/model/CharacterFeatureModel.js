/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.character.techcharacter.model.CharacterFeatureModel', {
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
            //clazz: "com.qpp.qris.eds.domain.process.character.v2.TechRtObjectCharacterV2"
            //clazz: "com.qpp.qris.eds.domain.process.character.v2.LiteralTechTypeCharacterV2"
            //clazz: "com.qpp.qris.eds.domain.process.character.v2.LiteralTechCharacterV2"
            name: 'clazz',
            type: 'string',
        }
    ],
    proxy: {
        url: mBomApiPath + 'api/eds/techCharacterV2',
        type: 'uxrest',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
})
