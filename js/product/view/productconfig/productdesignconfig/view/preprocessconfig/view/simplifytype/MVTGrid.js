/**
 * @author xiu
 * @date 2023/4/3
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.preprocessconfig.view.simplifytype.MVTGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.MVTGrid',
    tbarCfg: null,
    designId: null,
    multiSelect: null,
    selectArray: null,
    initComponent: function () {
        var me = this;
        me.gridCfg = {
            // hidden: true,
            itemId: me.itemId,
            header: false,
            config: {
                editAction: false
            },
            selModel: Ext.create("Ext.selection.CheckboxModel", {
                injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                mode: me.multiSelect ? 'multi' : "single",//multi,simple,single；默认为多选multi
                checkOnly: false,//如果值为true，则只用点击checkbox列才能选中此条记录
                allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                enableKeyNav: true,//开启/关闭在网格内的键盘导航。
                showHeaderCheckbox: true
            }),
            store: me.store,
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                    itemId: '_id',
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    itemId: 'name',
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    dataIndex: 'productMaterialViewTypeId',
                    text: i18n.getKey('productMaterialViewTypeId'),
                    width: 200,
                    tdCls: 'vertical-middle',
                    itemId: 'productMaterialViewTypeId',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    dataIndex: 'materialPath',
                    text: i18n.getKey('materialPath'),
                    itemId: 'materialPath',
                    width: 200,
                    flex: 1,
                    tdCls: 'vertical-middle',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return JSAutoWordWrapStr(value);
                    }
                }
            ],
        };
          me.filterCfg = {
              header: false,
              height: 80,
              defaults: {
                  isLike: false,
                  margin: '5 20 5 0'
              },
              layout: {
                  type: 'column',
                  columns: 2
              },
              items: [
                  {
                      xtype: 'textfield',
                      name: '_id',
                      itemId: 'id',
                      hideTrigger: true,
                      fieldLabel: i18n.getKey('id'),
                  },
                  {
                      xtype: 'numberfield',
                      name: 'productConfigDesignId',
                      itemId: 'productConfigDesignId',
                      tdCls: 'vertical-middle',
                      hidden: true,
                      value: me.designId,
                  },
                  // 过滤已选择的id
                  {
                      xtype: 'textfield',
                      name: 'excludeIds',
                      itemId: 'excludeIds',
                      tdCls: 'vertical-middle',
                      hidden: true,
                      value: `[${me.selectArray}]`,
                  },
                  {
                      xtype: 'textfield',
                      name: 'productMaterialViewTypeId',
                      itemId: 'productMaterialViewTypeId',
                      labelWidth: 140,
                      width: 320,
                      hideTrigger: true,
                      fieldLabel: i18n.getKey('productMaterialViewTypeId'),
                  },
                  {
                      xtype: 'textfield',
                      name: 'name',
                      itemId: 'name',
                      hideTrigger: true,
                      fieldLabel: i18n.getKey('name'),
                  },
              ]
          };
        me.callParent();
    },
})
