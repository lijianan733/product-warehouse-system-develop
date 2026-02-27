Ext.define('CGP.mmaterialprocess.mbom.uxcomponent.OptionalMaterialForm', {
    extend: 'Ext.form.Panel',
    padding: 3,


    defaultType: 'displayfield',
    bodyStyle: '/*border-top:0;*/border-color:silver;',
    /*header: {
     style: 'background-color:white;border-color:silver;',
     color: 'white',
     border: '1 0 0 0'
     },*/
    header: false,
    defaults: {
        labelAlign: 'left',
        margin: '0 0 3 6',
        width: '100%'
    },

    initComponent: function () {

        var me = this;


        me.items = [{
            fieldLabel: i18n.getKey('物料'),
            name: 'optionalMaterial',
            itemId: 'optionalMaterial'
        }, {
            fieldLabel: i18n.getKey('子物料黑名单'),
            name: 'excludedMaterials',
            itemId: 'excludedMaterials'
        }];

        //me.title = '<font color=green>' + i18n.getKey('linkman') + '</font>'
        me.dockedItems = [{
            xtype: 'toolbar',
            dock: 'top',
            //style: 'background-color:silver;',
            color: 'black',
            bodyStyle: 'border-color:silver;',
            //border: '1 0 0 0',
            //baseCls: 'customNoBorder',
            items: [{
                xtype: 'button',
                itemId: 'edit',
                baseCls: 'customNoBorder',
                text: i18n.getKey('edit'),
                handler: function () {
                    Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.SelectOptionalMaterial', {
                        value: me.value,
                        rootNode: me.rootNode,
                        formPanel: me
                    }).show();
                }
            }, {
                xtype: 'button',
                itemId: 'delete',
                baseCls: 'customNoBorder',
                text: i18n.getKey('delete'),
                handler: function () {
                    me.ownerCt.remove(me);
                    me.destroy();
                }
            }]

        }];
        /*me.tbar = [{
         xtype: 'displayfield',
         fieldLabel: false,
         value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('linkman') + '</font>'
         },{
         xtype: 'button',
         text: i18n.getKey('edit'),
         action: 'edit'
         }];*/

        me.callParent(arguments);
        me.setFormValue(me.value);

    },
    setFormValue: function (data) {
        var me = this;
        if (Ext.isEmpty(data)) {
            return;
        }
        me.value = data;
        var optionalMaterial = me.getComponent('optionalMaterial');
        var excludedMaterials = me.getComponent('excludedMaterials');
        optionalMaterial.setValue(/*data.material.name+'('+*/data.material.idReference/*+')'*/);
        var excludedMaterialValue = '';
        if (!Ext.isEmpty(data.excludedMaterials)) {
            Ext.Array.each(data.excludedMaterials, function (item, index) {
                excludedMaterialValue +=  /*data.material.name+'('+*/item.idReference/*+')'*/;
                if (data.excludedMaterials.length - 1 != index) {
                    excludedMaterialValue += ','
                }
            });
            excludedMaterials.setValue(excludedMaterialValue);
        }

    },
    getFormValue: function (data) {
        return this.value;
    }
});
