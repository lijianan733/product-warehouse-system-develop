/**
 * Created by nan on 2021/7/26
 */

Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.multi.InfoFrom', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.infoform',
    isValidForItems: true,//是否校验时用item.forEach来处理
    autoScroll: true,
    frame: false,
    border: false,
    layout: 'anchor',
    rawData: null,
    readOnly: false,
    defaults: {
        padding: 10,
        allowBlank: false,
        width: 450,
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'textarea',
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'textfield',
                hidden: true,
                fieldLabel: i18n.getKey('_id'),
                allowBlank: true,
                name: '_id',
                itemId: '_id'
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('clazz'),
                name: 'clazz',
                hidden: true,
                itemId: 'clazz',
                value: 'com.qpp.qris.eds.domain.dbom.process.CollectiveProcessDescription'
            },
            {
                xtype: 'inputinfogridgield',
                name: 'descriptionInputs',
                itemId: 'descriptionInputs',
                minHeight: 100,
                allowBlank: true,
            }
        ]
        me.callParent();
    }
})