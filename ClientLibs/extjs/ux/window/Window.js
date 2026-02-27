/**
 * 表格弹窗
 */
Ext.define('Ext.ux.window.Window', {
	extend: 'Ext.window.Window',
	alias: 'uxwindow',
	config: {
		title : 'config',
		autoHeight : 'true',
		layout : 'card',
		width : 600,
		closeAction : 'hidden'
	},
	gridCfg: {
		simpleSelect : false,
		multiSelect : true,
		selType : 'checkboxmodel',
		viewConfig : {
			forceFit : true,
			stripeRows : true
		},
		inpputId: 'id',
		bbar: [{
				text : 'confirm',
				handler : function(o) {
					var grid = o.ownerCt.ownerCt;
					var records = grid
							.getSelectionModel()
							.getSelection();
					var value = [];
					for (var i = 0; i < records.length; i++) {
						value.push(records[i]
								.get('name'));
					}
					paperSize.setValue(value
							.join(';'));
					grid.ownerCt.hide(this);
				}
			}]
	},
	constructor: function(config) {//初始化
		var me = this;
		config = config||{};
		config = Ext.merge(me.config, config);
		me.callParent([config]);
	},
	addGrid: function(gridCfg) {//增加grid，如果已经存在，则直接设为活动item
		var me = this;
		var grid = Ext.getCmp(gridCfg.id);
		gridCfg = Ext.merge(me.gridCfg, gridCfg); 
		if(!grid) {
			grid = new Ext.grid.Panel(gridCfg);
		}
		me.add(grid);
		me.layout.setActiveItem(gridCfg.id);
		me.setSelect(grid, Ext.getCmp(gridCfg.inputId).getValue());
		me.show();
		me.setWindowPosition(gridCfg.inputId);
	},
	setSelect: function(grid, value) {//根据输入值选中记录
		if(value=="") return;
    	var store = grid.getStore();
		var ids = value.split(';');
		store.each(function(r){
			for(var i=0;i<ids.length;i++) {
				if(ids[i]=="") continue;
				if(r.get('id')==ids[i]) {
					grid.getSelectionModel().select(r,true);
				}
			}
		})
	},
	setWindowPosition : function(el) {//设置弹窗的位置
		var me = this;
		me.setX(Ext.get(el).el.getX() + Ext.getCmp(el).labelWidth);
		me.setY(Ext.get(el).el.getY() + Ext.get(el).el.getHeight());
	}
});